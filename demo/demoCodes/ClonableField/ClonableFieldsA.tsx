import { checker, clonableFields, form, input } from "../../../src";
import { FormStyles } from "./FormStyles";
import { StylesColumn } from "../styles/StylesColumn";

const addressTypes = [
  { value: "residencial", description: "Residencial" },
  { value: "comercial", description: "Comercial" },
];

export default function ClonableFieldsA() {
  return (
    <form.Core id="form-clonable-fields-a" className="card card-body p-30" style={{ width: "100%" }}>

      <FormStyles>

        <div className="row">
          <StylesColumn className="col-md-6">
            <input.Storage>
              <input.Core id="name-a" label="Nome" placeholder="Digite seu nome" />
            </input.Storage>
          </StylesColumn>
        </div>

        <clonableFields.Storage clonableName="addresses-a" maxGroups={4}>

          <div className="clonable-tools" style={{justifyContent:'start', gap:'0.5rem'}}>
            <clonableFields.tool.Filter />
            <clonableFields.tool.Add>Adicionar endereço</clonableFields.tool.Add>
            <clonableFields.tool.Clean title="Limpar todos os campos" />
            <clonableFields.tool.Resume />
          </div>

         

          <clonableFields.Row>

            <clonableFields.Box>

              <input.Storage>
                <input.Core id="address-a" label="Endereço" placeholder="Rua, avenida..." />
              </input.Storage>

              <input.Storage>
                <input.Core id="address-number-a" label="Número" type="number" placeholder="Número" />
              </input.Storage>

              <checker.Storage>
                <checker.Core
                  id              = "address-type-a"
                  label           = "Tipo de endereço"
                  max             = {1}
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

