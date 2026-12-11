import styled from "styled-components";
import { Clean } from "../../../src/Components/Fields/Acesssories/Tools/FieldToolClean";
import { Copy } from "../../../src/Components/Fields/Acesssories/Tools/FieldToolCopy";
import { StylesColumn } from "../styles/StylesColumn";
import { StyledCompositions } from "../styles/StyledCompositions";
import { input } from "../../../src/Components/Fields/CoreFields/Input/Input";
import { form, select, TOption } from "../../../src";

const COUNTRIES_OPTIONS: TOption[] = [
  { value: "br", description: "Brasil" },
  { value: "ca", description: "Canadá" },
  { value: "pt", description: "Portugal" },
];

const DynamicLabel = (emptyText:string, activeText: string) => {
    return <input.label.Dynamic
        activeModeLabel = {{text: activeText, style:{'top': '-20px', width: 'auto', fontSize: '12px'}}}
        emptyModeLabel  = {{text: emptyText , style:{'top': '2px', color: 'grey', width: '300px'}}}/>
}

export default function IntroProps() {

    return (
        <form.Core id="form-intro-props" className="card card-body p-30">

            <FormStyles>

                <StyledCompositions className="row">

                    <StylesColumn  className="col-md-6 column column A">
                        <span className="column-span">A</span>
                        <input.Storage style={{position: 'relative'}}>
                            {DynamicLabel("Nome Completo", "Nome")}
                            <input.Core
                                id          =   "name_props"
                                stateLogger
                                minLength   =   {5}/>
                            <input.Box className="tools-box">
                                <Clean />
                                <Copy />
                            </input.Box>
                        </input.Storage>
                    </StylesColumn>

                    <StylesColumn  className="col-md-6 column column B">
                        <span className="column-span">B</span>
                        <select.Storage>
                            {DynamicLabel("Escolha 1 país", "País")}
                            <select.Core 
                                    id              =   'country'
                                    max             =   {3}  
                                    stateLogger
                                    optionsConfig   =   {{options:COUNTRIES_OPTIONS}}>
                                <select.core.Dropdown>
                                    <select.core.dropdown.Options/>
                                </select.core.Dropdown>
                            </select.Core>
                        </select.Storage>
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
        
        &.focused  {
            .display-box {
                border          :   none;
                outline         :   0;
                border-bottom   :   2px solid #8564bef8;
            }
        }

        .display-box {
            border          :   none;
            border-bottom   :   2px solid #ded5e6;  
        }

        label {
            display         :   flex;
            align-items     :   center;
            border-radius   :   4px 0 0 4px;
            padding         :   6px;
            background      :   transparent;
        }

        .tools-box {
            min-width       :   50px;
            width           :   auto;
            display         :   flex;
            padding         :   0 7px 0 7px;
            align-items     :   center;
            justify-content :   center;
            opacity         :   1 !important;
        }

    }
    .field-storage.readonly {
        background: #dfdae7f8;

        .field {
            background: #dfdae7f8;
        }
    }

`
