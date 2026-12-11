import { StylesColumn } from "../styles/StylesColumn";
import styled from "styled-components";
import { FaIcon, form, TLoadFnProps, TOption } from "../../../src";
import { SelectOptions } from "../../../src/Components/Fields/Acesssories/Dropdown/SelectDropdownOptions";
import { SelectDropdown } from "../../../src/Components/Fields/Acesssories/Dropdown/FieldDropdownBox";
import { SelectStorage } from "../../../src/Components/Fields/FieldStorage";
import { SelectCore } from "../../../src/Components/Fields/CoreFields/Select/SelectCore";
import { ReactNode } from "react";
import { faArrowDown, faArrowUp, faChevronDown, faChevronUp } from "@fortawesome/free-solid-svg-icons";

//Replica o Model Domain dos dados da tabela
type User = {
    id          : string;
    firstName   : string;
    lastName    : string;
    age         : string;
    gender      : string;
};

type Country = {
    id          : string;
    name        : string;
    code        : string;
    continent   : string;
};

const USERS_ENDPOINT        = 'http://localhost:3001/users';
const COUNTRIES_ENDPOINT    = 'http://localhost:3001/countries';

//Função customizável de formação das opções o type TOption[] permitindo que o campo select possa compreendê-las. 
const formatUsersOptions = (data: User[]): TOption[] => {
    return data.map((item) => ({
        value                 : `${item.id}`,
        description           : `${item.firstName} ${item.lastName}`,
        group                 : item.gender === 'male' ? 'Homens' : 'Mulheres',
    }));
};

const formatCountriesOptions = (data: Country[]): TOption[] => {
    return data.map((item) => ({
        value                 : `${item.id}`,
        description           : `${item.name} (${item.code})`,
    }));
};

//Função customizável de busca de opções via Ajax (pode escolher fetch, axios, etc...)
const fetchUsers = async (params: URLSearchParams): Promise<User[]> => {
    const query = params.toString();
    const response = await fetch(query ? `${USERS_ENDPOINT}?${query}` : USERS_ENDPOINT);
    if (!response.ok) {
        throw new Error(`Falha ao carregar usuários: ${response.status} ${response.statusText}`);
    }
    const users: unknown = await response.json();
    if (!Array.isArray(users)) {
        throw new Error('A resposta da API de usuários não contém uma lista.');
    }
    return users as User[];
};

const fetchCountries = async (params: URLSearchParams): Promise<Country[]> => {
    const query = params.toString() ;
    const response = await fetch(query ? `${COUNTRIES_ENDPOINT}?${query}` : COUNTRIES_ENDPOINT)
    if (!response.ok) {
        throw new Error(`Falha ao carregar usuários: ${response.status} ${response.statusText}`);
    }
    const users: unknown = await response.json();
    if (!Array.isArray(users)) {
        throw new Error('A resposta da API de usuários não contém uma lista.');
    }
    return users as Country[];
};

function formatGroupName(group:string, open:boolean=true): ReactNode {

    const descName      = group.toUpperCase() === 'HOMENS' ? '🤵 Homens' : '👩 Mulheres'
    const background    = group.toUpperCase() === 'HOMENS'? '#ee9b00' : "#6b9080"
    return <div style={{background, width: '100%', padding: '4px', display:'flex', justifyContent:'space-between'}}>
                <div>{descName}</div><div>{open ? <FaIcon icon={faChevronDown}/> : <FaIcon icon={faChevronUp}/>}</div>
            </div>

}

export default function SelectLoading() {

    //loadFn. Função customizável que deve retornar as opções em condições de serem lidas pelo select. 
    //Ele recebe como argumentos o valor inicial do select (se houver) bem como a prop interna optionsConfig (ver mais abaixo)
    const selectLoadUsers = async ({
        fieldId,
        initValue,
        optionsConfig,
        }: TLoadFnProps): Promise<any> => {

        const currentPage   = optionsConfig.pagination?.page
        const pageSize      = optionsConfig.pagination?.pageSize
        const page          = currentPage || 1;
        const limit         = pageSize || 20;

        if (fieldId ===  'select-dynamic-users') {
            //Carregamento das opções correspondentes aos valores pré-selecionados
            if (initValue?.length) {
                const usersById = await Promise.all(initValue.map((id) => {
                    const params = new URLSearchParams({ id });
                    return fetchUsers(params);
                }));
                return formatUsersOptions(usersById.flat());
            }
            const params = new URLSearchParams({
                _page: String(page),
                _limit: String(limit),
            });
    
            return await fetchUsers(params);

        } else if  (fieldId ===  'select-dynamic-countries') {
            const params = new URLSearchParams({
                _page: String(page),
                _limit: String(limit),
            });
            return formatCountriesOptions(await fetchCountries(params));

        } else {
            return
        }
    };

    return (

        <form.Core id="form-select-dynamic-loading" className="card card-body p-30">
            <FormStyles>

                <div className="row" style={{justifyContent:'center'}} >

                    <StylesColumn  className="col-md-6 column column E">
                        <span className="column-span">E</span>
                        <SelectStorage>
                            <SelectCore 
                                    id              =   'select-dynamic-countries' 
                                    placeholder     =   "Selecione um país"
                                    max             =   {5}
                                    optionsConfig   =   {{loadFn:selectLoadUsers, pagination:{pageSize: 11}}}>
                            </SelectCore>
                        </SelectStorage>
                    </StylesColumn>

                <StylesColumn  className="col-md-6 column column F">
                        <span className="column-span">F</span>
                        <SelectStorage>
                            <SelectCore 
                                    id              =   'select-dynamic-users'
                                    value           =   {['7', '19']}
                                    max             =   {3}  
                                    placeholder     =   "Selecione até 3 usuários"
                                    stateLogger
                                    optionsConfig   =   {{loadFn:selectLoadUsers, pagination:{pageSize: 20}}}>
                                <SelectDropdown>
                                    <SelectOptions 
                                        formattGroupNameFn  =   {formatGroupName}
                                        formattOptionsFn    =   {formatUsersOptions}/>
                                </SelectDropdown>
                            </SelectCore>
                        </SelectStorage>
                    </StylesColumn>
                </div>

            </FormStyles>
        </form.Core>

    );

}


//Tipagem da função loadOp
// type TLoadFnProps = {
//     fieldId?        : string;           //(1) 👉🏻 Id do Select. Permite usar condicionais e usar uma mesma função para diversos selects;  
//     initValue?      : string[];         //(2) 👉🏻 Valor inicial do campo;  
//     optionsConfig   : {
//         searchBy        : string[];     //(3) 👉🏻 Nome das colunas para a busca de opções pelo usuário ao digitar na caixa de busca;  
//         searchTerm      : string;       //(4) 👉🏻 Termo de busca. É o texto digitado pelo usuário na caixa de busca do select;  
//         options         : TOption[];    //(5) 👉🏻 As opções.
//         preSelecteds    : TOption[];    //(6) 👉🏻 As opções referentes apenas aos valores pré-selecionados. 
//         pagination: {
//             page        : number;       //(7) 👉🏻 Número da página da consulta paginada;
//             pageSize    : number;       //(8) 👉🏻 Número de itens por página na consulta paginada;
//         };
//     };
// }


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
        background      :   #d8e0e7a6 !important;
        border-bottom   :   1px solid #c2b9d3f8;
        border-radius   :   6px 6px 0 0;

        .display-box {
            border: none;
            height: 50px;
        }

        &.focused  {
            border-bottom   :   1px solid #8564bef8;
        }

        label {
            display         :   flex;
            align-items     :   center;
            border-radius   :   4px 0 0 4px;
            padding         :   6px;
            font-weight     :   550;
            background      :   transparent;
            color           :   #8564bef8;
        }

        .tools-box {
            min-width       :   50px;
            width           :   auto;
            display         :   flex;
            padding         :   0 7px 0 7px;
            align-items     :   center;
            justify-content :   center;
            color           :   #8564bef8;
            opacity         :   1 !important;
        }

        .message-box {
            position        :   absolute;
            top             :   50px;
            color           :   tomato;

            ul {
                list-style  :   none; 
                margin      :   0; 
                padding     :   0;      
            }

            li {
                margin      :   0;
                padding     :   0;
            }
        }

    }

    .checker-field-storage {
        background      :   white !important;

        .form-check {
            display         :   flex;
            justify-content : center !important;
            align-items     : center;

            &:hover {
                background:  #d8e0e7a6 !important;
            }
        }
    }

    #cep-cb-field-storage.assessed:not(.focused) {
        border-bottom: 1px solid #d15148f8; 
    }
    #cep-cb-field-storage.assessed.ready:not(.focused) {
        border: 1px solid #8564bef8; 
    }

    .field-storage.readonly {
        background: #dfdae7f8;

        .field {
            background: #dfdae7f8;
        }
    }

    #toggle-cpf-field-storage {
        border          : none;   
        
        label {
            padding: 2px;
        }
    
    }
`