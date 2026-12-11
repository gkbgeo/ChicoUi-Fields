import { checker, clonableFields, form, input } from "../../../src";
import { FormStyles } from "./FormStyles";
import { StylesColumn } from "../styles/StylesColumn";

const addressTypes = [
  { value: "1"  , description: "Residencial" },
  { value: "2"  , description: "Comercial" },
];

const addressesFromBack = [
  {
    "address-b"         : "Rua das Flores",
    "address-number-b"  : "120",
    "address-type-b"    : ["1"],
  },
  {
    "address-b"         : "Avenida Central",
    "address-number-b"  : "450",
    "address-type-b"    : ["2"],
  },
];

export default function ClonableFieldsB() {
  return (
    <form.Core id="form-clonable-fields-b" className="card card-body p-30" style={{ width: "100%" }}>
      <FormStyles>
        <div className="row">
          <StylesColumn className="col-md-6">
            <input.Storage>
              <input.Core id="name-b" label="Nome" value="Ana Oliveira" />
            </input.Storage>
          </StylesColumn>
        </div>

        <clonableFields.Storage
          clonableName    = "addresses-b"
          defaultGroups   = {addressesFromBack}
          maxGroups       = {4}>

          <div className="clonable-tools" style={{justifyContent:'end', gap:'0.5rem'}}>
            <clonableFields.tool.Filter />
            <clonableFields.tool.Add>Adicionar endereço</clonableFields.tool.Add>
            <clonableFields.tool.Clean title="Limpar todos os campos" />
            <clonableFields.tool.Resume />
          </div>

          <clonableFields.Row>
            <clonableFields.Box>
              <input.Storage>
                <input.Core id="address-b" label="Endereço" placeholder="Rua, avenida..." />
              </input.Storage>

              <input.Storage>
                <input.Core id="address-number-b" label="Número" type="number" placeholder="Número" />
              </input.Storage>

              <checker.Storage>
                <checker.Core
                  id              = "address-type-b"
                  label           = "Tipo de endereço"
                  max             = {1}
                  stateLogger
                  optionsColumns  = {2}
                  optionsConfig   = {{ options: addressTypes }}/>
              </checker.Storage>

            </clonableFields.Box>
            <div className="group-row-actions">
              <clonableFields.row.tool.Clean title="Limpar esta linha" />
            </div>
          </clonableFields.Row>
        </clonableFields.Storage>
      </FormStyles>
    </form.Core>
  );
}
