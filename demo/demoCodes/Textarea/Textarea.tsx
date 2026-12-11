import styled from "styled-components"
import { form, textarea } from "../../../src"
import { StylesColumn } from "../styles/StylesColumn"
import { TextareaCore } from "../../../src/Components/Fields/CoreFields/Textarea/TextareaCore"

export default function Textarea() {

    return (
        <form.Core id="form-textarea-demo" className="card card-body p-30">
            <StylesForm className="row" style={{justifyContent:'center'}}>
                <StylesColumn  className="col-md-6 column column A">
                <br></br>
                <span className="column-span">A</span>
                <textarea.Storage style={{position: 'relative'}}>
                    <textarea.Box>
                    <textarea.tool.Clean/>
                    <textarea.tool.CharCount />
                    </textarea.Box>
                    <TextareaCore
                    id          = "message"
                    resize      = "both"
                    label       = "Característica do Produto"
                    placeholder = "Detalhe as características gerais do produto..."
                    rows        = {3}
                    maxLength   = {500}/>
                </textarea.Storage>
                </StylesColumn>
            </StylesForm>
            </form.Core>
    )
}

const StylesForm = styled.div`


  .field-box {
    position        : absolute;
    display         : flex;
    top             : 0px;
    right           : 0px;
    width           : auto;
    justify-content : end; 
    color           : #5f80b1;
    font-size       : 0.85rem !important;
  }

  .field-storage.focused .display-box {
    border-color  : #86b7fe;
    outline       : 0;
    box-shadow    : 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
  }

`
