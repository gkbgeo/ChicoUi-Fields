import styled from "styled-components";
import { StylesColumn } from "../styles/StylesColumn";
import { StyledCompositions } from "../styles/StyledCompositions";
import { input } from "../../../src/Components/Fields/CoreFields/Input/Input";
import { checker, form, TFieldInnerProps, TOption, useFormFieldStore } from "../../../src";

const CHANGE_OPTIONS: TOption[] = [
  { value: "1", description: "value" },
  { value: "2", description: "disabled" },
  { value: "3", description: "functions.onBlur" },
];


export default function ExtModProps() {

    const setInput = useFormFieldStore(state => state.setInput)

    function handleOriginalOnBlur(state:TFieldInnerProps): Partial<TFieldInnerProps> {
        alert('Meu ALERTA ORIGINAL!')
        return {}
    }

    function handleNewOnBlur(state:TFieldInnerProps): Partial<TFieldInnerProps> {
        alert('Meu ALERTA alterado em cascata!')
        return {}
    }

    function handleChangeDepField (state:TFieldInnerProps): Partial<TFieldInnerProps> {
        const value = state.value as string[]
        if (value.includes('1')) {
            setInput('dependent-field', {value: 'Meu novo valor', disabled: false, functions:{onBlur:handleOriginalOnBlur}})
        } else if (value.includes('2')) {
            setInput('dependent-field', {disabled: true, value: 'Desabilitado' , functions:{onBlur:handleOriginalOnBlur}})
        } else if (value.includes('3')) {
            setInput('dependent-field', {disabled: false, value: 'onBlur Alterado', functions:{onBlur:handleNewOnBlur}})
        }
        return {}
    }

    return (

        <form.Core id="form-ext-mod-props" className="card card-body p-30">

            <FormStyles className="row">
                <StylesColumn  className="col-md-6 column column C">
                    <span className="column-span">C</span>
                    <checker.Storage >
                        <checker.Core
                            id              =   "change-props"
                            label           =   "Qual prop do campo ao lado deseja alterar?"
                            optionsColumns  =   {3}
                            functions       =   {{afterChange: handleChangeDepField}}
                            optionsConfig   =   {{options:CHANGE_OPTIONS}}
                            stateLogger/>
                    </checker.Storage>
                </StylesColumn>

                <StylesColumn  className="col-md-6 column column D">
                    <span className="column-span">D</span>
                    <input.Storage>
                        <input.Core 
                                label           =   "Campo dependente"
                                id              =   "dependent-field"
                                functions       =   {{onBlur: handleOriginalOnBlur}}  
                                stateLogger>
                        </input.Core>
                    </input.Storage>
                </StylesColumn>
            </FormStyles>

        </form.Core>

    );

}


const FormStyles = styled(StyledCompositions)`
    flex-wrap   :   wrap;
    gap         :   0;
    width       :   100%;

    && > * {
        flex: 0 0 auto;
    }


    .field-storage {
        position        :   relative;
        margin-top      :   35px;
        width           :   100%;
        border          :   2px dashed #e27419;

        .display-box {
            border  : none;
            height  : 47px;
        }

        &.focused  {
            outline         :   0;
            box-shadow      :   0 0 0 0.25rem  #e2731973;
        }
        
        &.disabled {
            background  :  #dee2e6;
            color       :  #7e868d;
            cursor      :   not-allowed;
        } 

        .default-field-label {
            display         :   flex;
            align-items     :   center;
            border-radius   :   4px 0 0 4px;
            padding         :   6px;
            color           :    #e27419;
            font-weight     :   bold;
            background      :   transparent;
        }

        .form-check {
            label {
                display         :   flex;
                align-items     :   center;
                border-radius   :   4px 0 0 4px;
                padding         :   6px;
                background      :   transparent;
            }
            &:hover {
                background: #e9bf9d !important;
            }
        }

        .tools-box {
            min-width       :   50px;
            width           :   auto;
            display         :   flex;
            padding         :   0 7px 0 7px;
            align-items     :   center;
            justify-content :   center;
            opacity         :   1 !important;
        }

    }
    .field-storage.readonly {
        background: #dfdae7f8;

        .field {
            background: #dfdae7f8;
        }
    }

`;
