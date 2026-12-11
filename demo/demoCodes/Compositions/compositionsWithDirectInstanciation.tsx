import styled from "styled-components";

import { Clean } from "../../../src/Components/Fields/Acesssories/Tools/FieldToolClean";
import { Copy } from "../../../src/Components/Fields/Acesssories/Tools/FieldToolCopy";
import { StylesColumn } from "../styles/StylesColumn";
import { StyledCompositions } from "../styles/StyledCompositions";
import { Restore } from "../../../src/Components/Fields/Acesssories/Tools/FieldToolRestore";
import { FieldLabelDynamic } from "../../../src/Components/Fields/Acesssories/Label/FieldLabelDynamic";
import { FieldStorage, Input, InputStorage } from "../../../src/Components/Fields/FieldStorage";
import { Core, InputCore } from "../../../src/Components/Fields/CoreFields/Input/InputCore";
import {  InputBox } from "../../../src/Components/Fields/FieldBox";
import { form } from "../../../src";

export default function compositionsWithDirectInstanciation() {

    interface DynamicLabelProps {
        textLabel: string;
    }

    const DynamicLabel = ({ textLabel }: DynamicLabelProps) => {
        return <FieldLabelDynamic 
                    emptyModeLabel   =   {{text: textLabel, style: {left: '8px', top: '10px' , color: '#8564bef8', fontWeight: 'bold', fontSize: '16px' }}}
                    activeModeLabel  =   {{style: {left: '16px', top: '-13px' , color: '#8564bef8', fontWeight: '400', background: 'white', padding: '1px 5px', width:'auto', fontSize: '13px' }}}/>                        
    }

    return (

        <form.Core id="form-compositions-with-direct-instanciation" className="card card-body p-30">

            <FormStyles>

                <StyledCompositions className="row">

                    <StylesColumn  className="col-md-6 column column D">
                        <span className="column-span">D</span>
                            <FieldStorage>
                                <DynamicLabel textLabel={"CEP"}/>
                                <InputCore
                                    id      = "cep_nsp"
                                    value   = {"90235-333"}/>
                                <InputBox className="tools-box">
                                    <Clean />
                                    <Copy />
                                    <Restore/>
                                </InputBox>
                            </FieldStorage>
                    </StylesColumn>

                    <StylesColumn  className="col-md-6 column column E">
                        <span className="column-span">E</span>
                            <InputStorage>
                                <DynamicLabel textLabel={"Logradouro"}/>
                                <InputCore
                                    id          =   "address"
                                    value       =   "Rua da Alegria"/>
                                <InputBox className="tools-box">
                                    <Clean />
                                    <Copy />
                                    <Restore/>
                                </InputBox>
                            </InputStorage>
                    </StylesColumn>

                    <StylesColumn  className="col-md-6 column column F" style={{marginTop: '20px'}}>
                        <span className="column-span">F</span>
                            <Input>
                                <DynamicLabel textLabel={"Logradouro"}/>
                                <Core
                                    id          =   "neighborhood"
                                    value       =   "Bairro Feliz" />
                                <InputBox className="tools-box">
                                    <Clean />
                                    <Copy />
                                    <Restore/>
                                </InputBox>
                            </Input>
                    </StylesColumn>

                </StyledCompositions>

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
        border          :   1px solid #dee2e6;  
        border-radius   :   6px;

        &.focused  {
            border-color:   #8564bef8;
            outline     :   0;
            box-shadow  :   0 0 0 0.25rem #8564be44;
        }

        .display-box {
            border: none !important;
            height: 45px;
            padding: 0 10px;
        }

        label {
            position        :   absolute;
            top             :   -25px;
            display         :   flex;
            align-items     :   center;
            color           :   #8564bef8;
            padding         :   0 5px;
        }

        .tools-box {
            min-width       :   50px;
            width           :   auto;
            display         :   flex;
            padding         :   0 8px 0 8px;
            align-items     :   center;
            justify-content :   center;
            opacity         :   1 !important;
            background      :   #8564be44;
            color           :   white;
            border-radius   :   0 4px 4px 0;
        }


    }
`

