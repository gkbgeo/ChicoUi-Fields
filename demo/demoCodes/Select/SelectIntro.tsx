import styled from "styled-components";
import { form, TOption } from "../../../src";
import { StylesColumn } from "../styles/StylesColumn";
import { Select } from "../../../src/Components/Fields/FieldStorage";
import { FieldLabelDefault } from "../../../src/Components/Fields/Acesssories/Label/FieldLabelDefault";
import { SelectCore } from "../../../src/Components/Fields/CoreFields/Select/SelectCore";



const options: TOption[] = [
  { value: "br", description: "Brasil" },
  { value: "ca", description: "Canadá" },
  { value: "pt", description: "Portugal" },
];

export default function SelectConditionLoading() {

    return <form.Core id="form-select-demo" className="card card-body p-30">
              <FormStyles className="row" style={{justifyContent:'center'}} >
                <StylesColumn  className="col-md-6 column column A">
                    <span className="column-span">A</span>
                    <Select>
                    <FieldLabelDefault children='País'/>
                    <SelectCore 
                        id            = 'simple-select' 
                        optionsConfig = {{options}}
                        stateLogger>
                    </SelectCore>
                    </Select>
                    </StylesColumn>
              </FormStyles>
            </form.Core>


}


const FormStyles = styled.div`

  .display-box {
    border        : 2px solid  #a1afc4 !important;
    height        : 50px;
    border-radius : 4px;
    display       : flex;
    align-items   : center;
  }

  .field-storage.focused {
      .display-box {
        border-color  : #86b7fe !important;
        outline       : 0;
        box-shadow    : 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
      }
    }

`



