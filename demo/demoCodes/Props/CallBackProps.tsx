import styled from "styled-components";
import { Clean } from "../../../src/Components/Fields/Acesssories/Tools/FieldToolClean";
import { Copy } from "../../../src/Components/Fields/Acesssories/Tools/FieldToolCopy";
import { Instructions } from "../../../src/Components/Fields/Acesssories/Tools/FieldToolInstructions";
import { StylesColumn } from "../styles/StylesColumn";
import { StyledCompositions } from "../styles/StyledCompositions";
import { Restore } from "../../../src/Components/Fields/Acesssories/Tools/FieldToolRestore";
import { input } from "../../../src/Components/Fields/CoreFields/Input/Input";
import { checker, FaIcon, form, TFieldInnerProps, useFormFieldStore } from "../../../src";
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import { ReactNode } from "react";
import { CSSProperties } from "@mui/material";
import { Message } from "../../../src/Components/Fields/Acesssories/Messages/FieldMessages";

export default function CallBackProps() {

    const setInput = useFormFieldStore(state => state.setInput)

    function handleChangeCepVFlag(state:TFieldInnerProps):ReactNode {
        const ready = state.ready
        return ready ? <FaIcon icon={faCheckCircle}/> : <></>
    }

    function handleCepBlur(state: TFieldInnerProps): Partial<TFieldInnerProps> {
        const rawValue = (state.value as string) || '';
        const value = rawValue.replace(/\D/g, ''); // Extrai apenas os números
        const messages: string[] = [];
        let ready = false;

        // Verifica se há caracteres inválidos (diferentes de números e hífen)
        const hasInvalidChars = /[^0-9-]/.test(rawValue);
        if (hasInvalidChars) {
            messages.push("O valor deve conter apenas números! Prop 'ready' = false ");
        }

        let formattedCep = rawValue;

        // Se tiver exatamente 8 dígitos, formata para NNNNN-NNN
        if (value.length === 8) {
            formattedCep = `${value.slice(0, 5)}-${value.slice(5, 8)}`;
            messages.push("Correto! Prop 'ready' = true ")
            ready = true; // Só fica true se tiver exatamente 8 dígitos
        } else if (value.length > 0) {
            messages.push("O CEP deve conter exatamente 8 números no formato NNNNN-NNN! Prop 'ready' = false ");
            ready = false;
        }

        // validação final de segurança: garante que o formato final atende rigorosamente ao padrão NNNNN-NNN
        if (ready && !/^\d{5}-\d{3}$/.test(formattedCep)) {
            ready = false;
        } else {

        }

        return { 
            messages,
            value: formattedCep,
            ready
        };
    }

    function manegeCepMessage(state:TFieldInnerProps):ReactNode {
        const hasMessages = state?.messages

        if (state?.assessed && !state?.focused && state?.value.length > 0){
            const color = state.ready ? '#8564bef8' : '#d15148f8'
            return <ul>{hasMessages.map((msg: string, k: number) => <li key={k} style={{color}}>{msg}</li>)}</ul>
        }
        return <></>
    }

    function handleChangeCPF(state: TFieldInnerProps): Partial<TFieldInnerProps> {

        const onlyNumbers = ((state.value as string) || "").replace(/\D/g, "").slice(0, 11);
        let formattedValue = onlyNumbers;

        if (onlyNumbers.length > 9) {
            formattedValue = `${onlyNumbers.slice(0, 3)}.${onlyNumbers.slice(3, 6)}.${onlyNumbers.slice(6, 9)}-${onlyNumbers.slice(9, 11)}`;
        } else if (onlyNumbers.length > 6) {
            formattedValue = `${onlyNumbers.slice(0, 3)}.${onlyNumbers.slice(3, 6)}.${onlyNumbers.slice(6)}`;
        } else if (onlyNumbers.length > 3) {
            formattedValue = `${onlyNumbers.slice(0, 3)}.${onlyNumbers.slice(3)}`;
        }
        const ready = onlyNumbers.length === 11;

        return { 
            value: formattedValue, 
            ready,
            readOnly: ready

        };
    }

    function handleToggleCPF(state: TFieldInnerProps): Partial<TFieldInnerProps> {

        const value = state.value as string[]

        if (value.length > 0) {
            setInput('cpf-cb-two', {shouldRender: true})
        } else {
            setInput('cpf-cb-two', {shouldRender: false, value: ''})
        }

        return {};
    }

    const cepValFlagStyle = {   position    :'absolute', 
                                top         :'-13px', 
                                left        : '-13px', 
                                fontSize    : '16px', 
                                color       :'#8564bef8', 
                                background  : 'white', 
                                borderRadius: '50px' } as CSSProperties

    return (

        <form.Core id="form-call-back-props" className="card card-body p-30">

            <FormStyles className="row">

                <StylesColumn  className="col-md-6 column column E">
                    <span className="column-span">E</span>
                    <input.Storage style={{position: 'relative'}}>
                        <input.tool.validationFlag.Free 
                            contentManagementFn =   {handleChangeCepVFlag}
                            style               =   {cepValFlagStyle}/>
                        <input.Core
                            id          =   "cep-cb"
                            maxLength   =   {8}
                            minLength   =   {9}
                            functions   =   {{onBlur: handleCepBlur}}
                            placeholder =   "Digite apenas números"
                            label       =   {<span>CEP</span>}
                            stateLogger/>
                        <input.Box className="tools-box">
                            <Clean />
                            <Copy />
                            <Instructions content={'Digite apenas números'}/>
                        </input.Box>
                        <input.Box className="message-box">
                            <Message contentManegeFn={manegeCepMessage}/>
                        </input.Box>
                    </input.Storage>
                </StylesColumn>

                <StylesColumn  className="col-md-6 column column F">
                    <span className="column-span">F</span>
                    <input.Storage style={{position: 'relative'}}>
                        <input.tool.validationFlag.Free 
                            contentManagementFn =   {handleChangeCepVFlag}
                            style               =   {cepValFlagStyle}/>
                        <input.Core
                            id          =   "cpf_cb"
                            label       =   {<span>CPF</span>}
                            minLength   =   {20}
                            functions   =   {{onChange: handleChangeCPF}}
                            placeholder =   "XXX.XXX.XXX-XX"/>
                        <input.Box className="tools-box">
                            <Clean />
                            <Copy />
                            <Restore/>
                        </input.Box>
                    </input.Storage>
                </StylesColumn>

                <StylesColumn  className="col-md-6 column column G">
                    <br></br><br></br>
                    <span className="column-span">G</span>
                    <checker.Storage style={{position: 'relative', width: '40%'}}>
                        <checker.Core
                            id              =   "toggle-cpf"
                            functions       =   {{afterChange: handleToggleCPF}}
                            optionAppearance=   "switch"
                            optionsConfig   =   {{options: [{value: '1', description: 'usar CPF'}]}}/>
                    </checker.Storage>
                </StylesColumn>

                <StylesColumn  className="col-md-6 column column H">
                    <br></br><br></br>
                    <span className="column-span">H</span>
                    <input.Storage style={{position: 'relative'}}>
                        <input.tool.validationFlag.Free 
                            contentManagementFn =   {handleChangeCepVFlag}
                            style               =   {cepValFlagStyle}/>
                        <input.Core
                            id              =   "cpf-cb-two"
                            shouldRender    =   {false}
                            label           =   {<span>CPF</span>}
                            functions       =   {{onChange: handleChangeCPF}}
                            placeholder     =   "XXX.XXX.XXX-XX"/>
                        <input.Box className="tools-box">
                            <Clean />
                            <Copy />
                            <Restore/>
                        </input.Box>
                    </input.Storage>
                </StylesColumn>


            </FormStyles>

        </form.Core>

  );
}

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
