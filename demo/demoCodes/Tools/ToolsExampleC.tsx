import styled from "styled-components";
import { form, input } from "../../../src";

export default function ToolsExampleC() {
  return (
    <FormStyles>
      <form.Core
        id="form-tools-example-c">
        <input.Storage style={{ position: "relative", marginTop: 38 }}>
          <input.Box className="tools-example-password-toggle">
            <input.tool.TogglePass />
          </input.Box>
          <input.Core
            id          = "field-tools-example-password-toggle"
            type        = "password"
            label       = "Senha"
            placeholder = "Digite sua senha"
          />
        </input.Storage>
      </form.Core>
    </FormStyles>
  );
}

const FormStyles = styled.div`
  .tools-example-password-toggle {
    position  : absolute;
    top       : 2px;
    right     : 0;
    z-index   : 1;
    width     : auto;
    justify-content: flex-end;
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
    color: #5b9dff;
  }
`;
