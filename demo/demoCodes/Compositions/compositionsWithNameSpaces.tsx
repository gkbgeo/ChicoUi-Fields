import { input } from "../../../src/Components/Fields/CoreFields/Input/Input";
import { field } from "../../../src/Components/Fields/Field";
import { form } from "../../../src";
import { StylesColumn } from "../styles/StylesColumn";
import { StyledCompositions } from "../styles/StyledCompositions";
import styled from "styled-components";

export default function compositionsWithNameSpaces() {

    return (

        <form.Core id="form-compositions-with-name-spaces" className="card card-body p-30">

            <FormStyles>

                <StyledCompositions className="row">

                    <StylesColumn  className="col-md-6 column column A">
                        <span className="column-span">A</span>
                        <input.Storage >
                            <input.Core
                                id          =   "firtsName"
                                label       =   {<span style={{ color: "purple" }}>👧🏻 Nome completo</span>}/>
                        </input.Storage>
                    </StylesColumn>

                    <StylesColumn  className="col-md-6 column column B">
                        <span className="column-span">B</span>
                        <input.Storage >
                            <input.Box className="top-field">
                                <input.label.Default children={'CEP'}/>
                                <input.Box className="tools-box">                
                                    <input.tool.Clean />
                                    <input.tool.Copy />
                                    <input.tool.Instructions content="Digite o CEP apenas com números!" />
                                    <input.tool.Link url="https://viacep.com.br/" />
                                </input.Box>
                            </input.Box>
                            <input.Core
                                id          =   "cep"
                                stateLogger
                                placeholder =   "Apenas números"/>
                        </input.Storage>
                    </StylesColumn>
                    

                    <StylesColumn  className="col-md-6 column column C" style={{marginTop: '20px'}}>
                        <span className="column-span">C</span>
                        <field.Storage>
                            <input.Core
                                id          =   "address-nsp"
                                label       =   {<span style={{ color: "purple" }}>Logradouro</span>}
                                placeholder =   "Rua, Avenida ..."/>
                            <field.Box className="tools-box" style={{height: '20px'}}>
                                <field.tool.Clean />
                                <field.tool.Copy />
                            </field.Box>
                        </field.Storage>
                    </StylesColumn>

                </StyledCompositions>

            </FormStyles>
            
        </form.Core>

    );
}


const FormStyles = styled.div`

    .display-box {
        border-radius: 8px;
    }
        
    .field-storage.focused {
      .display-box {
        border-color  : #b486fe !important;
        outline       : 0;
        box-shadow    : 0 0 0 0.25rem rgba(140, 86, 211, 0.34);
      }
    }



`
