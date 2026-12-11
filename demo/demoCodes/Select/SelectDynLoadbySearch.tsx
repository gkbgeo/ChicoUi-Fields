import { StylesColumn } from "../styles/StylesColumn";
import styled from "styled-components";
import { ComponentRenderingError, FaIcon, form, TFieldInnerProps, TLoadFnProps, TOption, TSelectFieldInnerProps, useFormFieldStore } from "../../../src";
import { SelectOptions } from "../../../src/Components/Fields/Acesssories/Dropdown/SelectDropdownOptions";
import { SelectDropdown } from "../../../src/Components/Fields/Acesssories/Dropdown/FieldDropdownBox";
import {SelectSearch } from "../../../src/Components/Fields/Acesssories/Dropdown/SelectDropdownOptionSearch";
import { SelectStorage } from "../../../src/Components/Fields/FieldStorage";
import { SelectCore } from "../../../src/Components/Fields/CoreFields/Select/SelectCore";
import { SelectDisplay } from "../../../src/Components/Fields/Acesssories/Display/FieldDisplayBox";
import { SelectDisplayDefault } from "../../../src/Components/Fields/Acesssories/Display/SelectDisplayDefault";
import { faAngleDown, faCaretDown } from "@fortawesome/free-solid-svg-icons";
import { HTMLAttributes, useContext } from "react";
import { FieldContext } from "../../../src/Components/Fields/Configs/FieldContext";

//Replica o Model Domain dos dados da tabela
type User = {
    id          : string;
    firstName   : string;
    lastName    : string;
    age         : string;
    gender      : string;
};

const USERS_ENDPOINT = 'http://localhost:3001/users';
const SEARCHABLE_USER_FIELDS = ['firstName', 'lastName', 'age', 'gender'] as const;
type SearchableUserField = typeof SEARCHABLE_USER_FIELDS[number];
//Função customizável de formação das opções o type TOption[] permitindo que o campo select possa compreendê-las. 
const formatOptions = (data: any): TOption[] => {

    return data.map((item) => ({
        value                 : `${item.id}`,
        description           : `${item.firstName} ${item.lastName} (${item.age} anos)`,
        group                 : item.gender === 'male' ? 'Homens' : 'Mulheres',
    }));
};

//Função customizável de busca de opções via Ajax (pode escolher fetch, axios, etc...)
const fetchUsers = async (params: URLSearchParams): Promise<User[]> => {
    const query = params.toString();
    const response = await fetch(query ? `http://localhost:3001/users?${query}` : USERS_ENDPOINT);
    if (!response.ok) {
        throw new Error(`Falha ao carregar usuários: ${response.status} ${response.statusText}`);
    }
    const users: unknown = await response.json();
    if (!Array.isArray(users)) {
        throw new Error('A resposta da API de usuários não contém uma lista.');
    }
    return users as User[];
};

export default function SelectLoading() {

    const selectField = useFormFieldStore(
        (state) => state.formFields?.['select-dyn-search-one']
    );

    //loadFn. Função customizável que deve retornar as opções em condições de serem lidas pelo select. 
    //Ele recebe como argumentos o valor inicial do select (se houver) bem como a prop interna optionsConfig (ver mais abaixo)
    const selectLoadUsers = async ({
        initValue,
        optionsConfig,
        }: TLoadFnProps): Promise<TOption[]> => {

        const searchTerm            = optionsConfig.searchTerm
        const currentPage           = optionsConfig.pagination?.page
        const pageSize              = optionsConfig.pagination?.pageSize
        const configuredSearchBy    = optionsConfig.searchBy;
        const searchBy              = Array.isArray(configuredSearchBy) ? configuredSearchBy : [];

        //Carregamento das opções correspondentes aos valores pré-selecionados
        if (initValue?.length) {
            const usersById = await Promise.all(initValue.map((id) => {
                const params = new URLSearchParams({ id });
                return fetchUsers(params);
            }));
            return formatOptions(usersById.flat());
        }

        //Busca de opções conforme digitação no campo de busca do select.
        //A busca é feita nas colunas conforme props optionsConfig.searchBy ou, na ausência desta
        //prop busca em todas as coluna.
        
        const term = searchTerm?.trim() || '';
        const selectedFields = searchBy.filter(
            (field): field is SearchableUserField =>
                SEARCHABLE_USER_FIELDS.includes(field as SearchableUserField)
        );
        const searchAll     = searchBy.length === 0 || searchBy.includes('all') || selectedFields.length === 0;
        const page          = currentPage || 1;
        const limit         = pageSize || 20;
        
        if (term.length >= 3 && !searchAll && selectedFields.length > 1) {
            const matchesByField = await Promise.all(selectedFields.map((field) => {
                const params = new URLSearchParams({ [`${field}_like`]: term });
                return fetchUsers(params);
            }));
            const uniqueMatches = Array.from(
                new Map(matchesByField.flat().map((user) => [user.id, user])).values()
            ).sort((a, b) => Number(a.id) - Number(b.id));
            return formatOptions(uniqueMatches);
        }

        //A paginação só é aplicada à carga inicial, sem termo de busca.
        const params = new URLSearchParams();
        if (!term) {
            params.set('_page', String(page));
            params.set('_limit', String(limit));
        }

        if (term.length >= 3) {
            if (searchAll) {
                params.set('q', term);
            } else if (selectedFields.length === 1) {
                params.set(`${selectedFields[0]}_like`, term);
            }
        }

        return formatOptions(await fetchUsers(params));
    };

    return (

        <form.Core id="form-select-dyn-loadby-search" className="card card-body p-30">
        <FormStyles>

            <div className="row" style={{justifyContent:'center'}} >

                <StylesColumn  className="col-md-6 column column G">
                    <span className="column-span">G</span>
                    <SelectStorage>
                        <SelectCore 
                                id              =   'select-dyn-search-one'
                                max             =   {6} 
                                optionsConfig   =   {{loadFn:selectLoadUsers, pagination:{pageSize: 11}}}>
                            <SelectDisplay>
                                <SelectDisplayCustomizedOne state={selectField} />
                            </SelectDisplay>
                            <SelectDropdown>
                                <SelectSearch/>
                                <SelectOptions/>
                            </SelectDropdown>
                        </SelectCore>
                    </SelectStorage>
                </StylesColumn>

               <StylesColumn  className="col-md-6 column column H">
                    <span className="column-span">H</span>
                    <SelectStorage>
                        <SelectCore 
                            id              =   'select-dyn-search'
                            max             =   {6}  
                            stateLogger
                            optionsConfig   =   {{loadFn:selectLoadUsers, pagination:{pageSize: 20}}}>
                            <SelectDisplay>
                                <SelectDisplayCustomizedTwo />
                            </SelectDisplay>
                        </SelectCore>
                    </SelectStorage>
                </StylesColumn>
            </div>

        </FormStyles>
        </form.Core>

    );

}

type TSelectDisplayCustomizedProps = HTMLAttributes<HTMLDivElement> & {
  state: TFieldInnerProps;
};

export const SelectDisplayCustomizedOne: React.FC<TSelectDisplayCustomizedProps> = ({state, ...props}) => {
    
  if (!state) return null
  const open            = 'isDropdownOpen' in state ? state?.isDropdownOpen : false
  
  return (
      
    <StyledBox  className = { [props.className , 
                              'display-custom-container', 
                              'select-display-custom-container'].filter(Boolean).join(" ")} 
                {...props}>

      <div className= {`display-content`}>
        {state.valueDescription || 'Selecione 6 opções'} 
      </div>

      {!state 
          ? <div></div>
          : !state.readOnly 
              && !state.disabled
              &&  <div className  = {`box-icon-toggle-dropdown ${open ? 'dropdown-open' : 'dropdown-close'}`}>
                    <div><FaIcon icon={faAngleDown} /></div>
                  </div>}
      
    </StyledBox> 
        
  );

};

export const SelectDisplayCustomizedTwo = ({...props}) => {
    
    const context = useContext(FieldContext);
  
    const state           = context.fieldStore;
    if (!state) return null

    return (
        
        <StyledBox  className = { [props.className , 
                                'display-custom-container', 
                                'select-display-custom-container'].filter(Boolean).join(" ")} 
                    {...props}>

        <div className= {`display-content`}>
            {abreviarLista(state.valueDescription) || 'Selecione 6 opções'} 
        </div>

        {!state 
            ? <div></div>
            : !state.readOnly 
                && !state.disabled
                &&  <div className  = {`box-icon-toggle-dropdown ${open ? 'dropdown-open' : 'dropdown-close'}`}>
                        <div><FaIcon icon={faAngleDown} /></div>
                    </div>}
        
        </StyledBox> 
            
    );

};

function abreviarLista(texto: string, limite = 4): string {
  if (!texto.trim()) return "";

  return texto
    .split(",")
    .map((item) => {
      const limpo = item.trim();
      if (!limpo) return "";
      return limpo.length > limite ? `${limpo.slice(0, limite)}...` : limpo;
    })
    .filter(Boolean)
    .join(", ");
}

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const FormStyles = styled.div`
    width   :   100%;

    .field-storage {
        position        :   relative;
        display         :   flex;
        margin-top      :   35px;
        width           :   100%;
        background      :   #6348922f !important;
        border-radius   :   12px;

        .display-box {
            border: none;
            height: 50px;

            .select-display-custom-container {
                height          :   100%;
                border          :   1px solid #8564bef8;
                border-radius   :   12px ;
                padding         :   0 0 0 10px;
            }

            .box-icon-toggle-dropdown {
                height          :   100%;
                width           :   50px;
                border-left     :   1px solid #8564bef8;
                display         :   flex;
                justify-content :   center;
                align-items     :   center;                
            }

        }

        &.focused  {
            .select-display-custom-container {
                border          :   1px solid  #8564bef8;
            }
        }

    }

`

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
// Definindo o componente Container com o tipo de propriedades

const StyledBox = styled.div`
  width         : 100%;
  height        : 100%;
  font-size     : 16px;
  display       : flex;
  align-items   : center;
  cursor        : pointer;
  overflow      : hidden;
  padding       : 5px 10px;

  .display-content {
    flex            : 1;
    min-width       : 0;
    max-height      : 100%;
    overflow-y      : auto;
    overflow-x      : hidden;
    overflow-wrap   : anywhere;
    color           : #8564bef8; 
  }

  .display-content {
    color           : #8564bef8; 

  width: 100%;
  }


  .box-icon-toggle-dropdown {
    div {
      transition: transform 0.3s ease 0.2s;
      display: inline-block;
    }

    &.dropdown-open div {
      transform: rotate(180deg);
    }

    &.dropdown-close div {
      transform: rotate(0deg);
    }
  }
`;

