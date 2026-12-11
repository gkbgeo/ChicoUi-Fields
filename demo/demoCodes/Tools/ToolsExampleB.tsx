import styled from "styled-components";
import { form, select, type TOption } from "../../../src";

const OPTIONS: TOption[] = [
  { value: "1", description: "Design" },
  { value: "2", description: "Desenvolvimento" },
  { value: "3", description: "Produto" },
  { value: "4", description: "Marketing" },
  { value: "5", description: "Suporte" },
];

export default function ToolsExampleB() {
  return (
    <FormStyles>
      <form.Core
        id    = "form-tools-example-b">
        <select.Storage style={{ position: "relative"}}>

          <select.Box className="tools-example-select-tools">
            <select.tool.Restore />
            <select.tool.Instructions content="Escolha uma área. Você pode alterar a seleção e restaurar o valor inicial." />
            <select.tool.SelectAll />
          </select.Box>

          <select.Core
            id            = "field-tools-example-select"
            required
            label         = {<div style={{display:'flex'}}><select.tool.validationFlag.Toggle /><div>Área de Interesse</div></div>}
            placeholder   = "Selecione uma área"
            value         = {["1"]}
            max           = {6}
            optionsConfig = {{ options: OPTIONS }}>
              
            <select.core.Dropdown>
              <select.core.dropdown.Search />
              <select.core.dropdown.Options />
            </select.core.Dropdown>
          </select.Core>
        </select.Storage>
      </form.Core>
    </FormStyles>
  );
}

const FormStyles = styled.div`
  .tools-example-select-tools {
    position    : absolute;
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

  .field-storage.focused .display-box {
    border-color  : #86b7fe;
    outline       : 0;
    box-shadow    : 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
  }

  .field-tool {
    color         : #5b9dff;
  }


`;