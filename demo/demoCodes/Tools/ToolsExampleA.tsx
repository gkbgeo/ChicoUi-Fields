import styled from "styled-components";
import { form, input } from "../../../src";

export default function ToolsExampleA() {
  return (
    <FormStyles>
      <form.Core
        id        = "form-tools-example-a">
        <input.Storage
          className = "tools-example-input-storage"
          style     = {{ position: "relative" }}>
          <input.Box className="tools-example-input-top">
            <input.tool.Clean />
            <input.tool.Copy />
            <input.tool.Link url="https://example.com" />
            <input.tool.Instructions content="Digite um nome com até 40 caracteres." />
          </input.Box>
          <input.Core
            id          = "field-tools-example-input"
            label       = {<div style={{display:'flex'}}><input.tool.validationFlag.Toggle /><div>Nome</div></div>}
            placeholder = "Digite seu nome"
            value       = "Ada Lovelace"
            required
            maxLength   = {40}/>

          <input.Box className="tools-example-input-counter">
            <input.tool.CharCount />
          </input.Box>
        </input.Storage>
      </form.Core>
    </FormStyles>
  );
}

const FormStyles = styled.div`
  .tools-example-input-top {
    position    : absolute;
    width       : 100%;
    top         : 3px;
    left        : 0;
    z-index     : 1;
    width       : 100%;
    justify-content: end;
    gap         : 0.5rem;
  }

  .display-box {
    border-radius : 5px;  
  }

  .field-storage.focused .display-box {
    border-color  : #86b7fe;
    outline       : 0;
    box-shadow    : 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
  }

  .field-tool {
    color         : #5b9dff;
  }


`;
