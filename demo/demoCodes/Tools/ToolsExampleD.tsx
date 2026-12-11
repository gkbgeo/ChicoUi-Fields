import styled from "styled-components";
import { form, input } from "../../../src";

export default function ToolsExampleD() {
  return (
    <FormStyles>
      <form.Core
        id="form-tools-example-d">
        <input.Storage style={{ position: "relative", marginTop: 38 }}>
          <input.tool.DelayShowPass delay={700} />
          <input.Core
            id          = "field-tools-example-password-delay"
            type        = "password"
            label       = "Senha"
            placeholder = "Digite sua senha para ver o último caractere por um instante"/>
        </input.Storage>
      </form.Core>
    </FormStyles>
  );
}

const FormStyles = styled.div`


  .display-box {
    border-radius : 5px;
  }

  .field-storage.focused .display-box {
    border-color  : #86b7fe;
    outline       : 0;
    box-shadow    : 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
  }

  .field-tool {
    color: #5b9dff;
  }
`;
