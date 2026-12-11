import { StylesColumn } from "../styles/StylesColumn";
import styled from "styled-components";
import { form, TFieldInnerProps, TLoadFnProps, TOption, useFormFieldStore } from "../../../src";
import { SelectOptions } from "../../../src/Components/Fields/Acesssories/Dropdown/SelectDropdownOptions";
import { SelectDropdown } from "../../../src/Components/Fields/Acesssories/Dropdown/FieldDropdownBox";
import { LabelDefault } from "../../../src/Components/Fields/Acesssories/Label/FieldLabelDefault";
import { FieldBox } from "../../../src/Components/Fields/FieldBox";
import { Clean } from "../../../src/Components/Fields/Acesssories/Tools/FieldToolClean";
import { Select, SelectStorage } from "../../../src/Components/Fields/FieldStorage";
import { SelectCore } from "../../../src/Components/Fields/CoreFields/Select/SelectCore";


//Função customizável de formação das opções o type TOption[] permitindo que o campo select possa compreendê-las. 
const formatOptions = (data: any[]): TOption[] => {
    return data.map((item) => ({
        value                 : `${item.id}`,
        description           : `${item.name}`
    }));
};

//Função customizável de busca de opções via Ajax (pode escolher fetch, axios, etc...)
const fetchOptions = async (param:string): Promise<any[]> => {
    const response = await fetch(`http://localhost:3001/${param}`);
    if (!response.ok) {
        throw new Error(`Falha ao carregar usuários: ${response.status} ${response.statusText}`);
    }
    const data: unknown = await response.json();
    if (!Array.isArray(data)) {
        throw new Error('A resposta da API de usuários não contém uma lista.');
    }
    return data as any[];
}; 


export default function SelectConditionLoading() {

    const setSelect = useFormFieldStore(state => state.setSelect)

    const selectLoadContinents = async ({}: TLoadFnProps): Promise<any> => {
        return await fetchOptions('continents')
    };

    const selectLoadEuroCoutries = async ({}: TLoadFnProps): Promise<any> => {
        return await fetchOptions('euro_countries')
    };

    const selectLoadSACoutries = async ({}: TLoadFnProps): Promise<any> => {
        return await fetchOptions('south_america_countries')
    };

    function hableClick(state: TFieldInnerProps):Partial<TFieldInnerProps> {
        const disabled = state.disabled
        if (disabled) alert("Escolha um continente!");
        return {}
    }

    function handleSelect(state:TFieldInnerProps):Partial<TFieldInnerProps> {
        const value = state.value as string[]
        if (value.length > 0) {
            if (value.includes('1')) {
                setSelect('select-cond-two', {optionsConfig: {loadFn: selectLoadSACoutries}, disabled: false, label:'País da América do Sul'})
            } else {
                setSelect('select-cond-two', {optionsConfig: {loadFn: selectLoadEuroCoutries}, disabled: false, label:'País da Europa'})
            }
        } else {
            setSelect('select-cond-two', {optionsConfig: {loadFn: undefined}, disabled: true, label:''})
        }
        return {}
    }

    return (

        <form.Core id="form-select-condition-loading" className="card card-body p-30">
            <FieldStyles>

                <div className="row" style={{justifyContent:'center', margin: '20px 0'}} >

                    <StylesColumn  className="col-md-6 column column I">
                        <span className="column-span">I</span>
                        <SelectStorage >
                            <FieldBox style={{display:'flex'}}>
                                <LabelDefault children='Continente' style={{width: '100%'}}/>
                                <Clean style={{color: '#127fc8'}}/>
                            </FieldBox>
                            <SelectCore 
                                    id              =   'select-continents'
                                    functions       =   {{afterChange: handleSelect}}
                                    optionsConfig   =   {{loadFn:selectLoadContinents}}>
                                <SelectDropdown>
                                    <SelectOptions formattOptionsFn={formatOptions}/>
                                </SelectDropdown>
                            </SelectCore>
                        </SelectStorage>
                    </StylesColumn>


                <StylesColumn  className="col-md-6 column column J">
                        <span className="column-span">J</span>
                        <Select>
                            <LabelDefault children=''/>
                            <SelectCore 
                                id              =   'select-cond-two'
                                functions       =   {{onClick: hableClick}}
                                placeholder     =   "Escolha seu país"
                                disabled>
                                <SelectDropdown>
                                    <SelectOptions formattOptionsFn={formatOptions}/>
                                </SelectDropdown>
                            </SelectCore>
                        </Select>
                    </StylesColumn>
                </div>

            </FieldStyles>
        </form.Core>

    );

}

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const FieldStyles = styled.div`
    .textarea-field-storage {
        width       :   100%;
        margin-top  :   35px;
    }
    .checker-field-storage {
        width       :   100%;
        margin-top  :   35px;
        position    :   relative;
        .tools-box {
            position    :   absolute;
            top         :   2px;
            width       :   100%;           
        }
    }
    .field-core-container {
       position : relative;
    }
    .disabled {
        .field-core-display-container {
            background: #e2e9ec;   
        }
    }

`;