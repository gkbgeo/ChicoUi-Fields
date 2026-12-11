import styled from "styled-components";
import { ButtonGroup } from "react-bootstrap";
import { eraserValueField } from "../Tools/Functions/Functions";
import { FC, useContext } from "react";
import { selectAllOptions } from "../../Functions/OptionFieldsFunctions";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { DropdownContext } from "./Configs/DropdownContext";
import { FieldContext } from "../../Configs/FieldContext";
import { TOption } from "../../GlobalStates/FormField_I&T";


export const SelectDropdownOptionsToggle:FC<React.HTMLAttributes<HTMLDivElement>> = ({...props}) => {

    const context               =   useContext(FieldContext)
    const drpDwnContext         =   useContext(DropdownContext)
    const { fieldStore,
        updateFieldInternally}  =   context;
    const state                 =   fieldStore
        
    if (drpDwnContext.type !== "dropdown" && state.field !== 'select') return errorComponent
    if (!state) return null
    
    const maxSels               =   state.max
    const handleClickEraser     =   () => eraserValueField(updateFieldInternally, state.id || '', 'select')
    const handleClickSelectAll  =   () => {
        const selectedValues = state.value as string[]
        const valuesToSelect = state.optionsConfig.options
            .map((option: TOption) => option.value)
            .filter((value: string) => !selectedValues.includes(value))
        selectAllOptions(valuesToSelect, updateFieldInternally, state.id ||'')
    }
    const allSelecteds          =   state.optionsConfig.options?.length == state.value.length
    const someSelecteds         =   state.value.length > 0
    const shouldRender          =   maxSels && maxSels >= state.optionsConfig.options?.length

    if (!shouldRender) return null;
    
    return (

        <StyledBox {...props} className = {["dropdown-options-toggle", props.className].filter(Boolean).join(" ")}>

            <ButtonGroup size="sm">

                <button disabled    =   {allSelecteds}
                        className   =   "btn btn-outline-secondary btn-select-all btn-options-toggle"   
                        onClick     =   {handleClickSelectAll}>   
                        Selecionar tudo    
                </button>

                <button disabled    =   {!someSelecteds}
                        className   =   "btn btn-outline-secondary btn-deselect-all btn-options-toggle"      
                        onClick     =   {handleClickEraser}>   
                        Desmarcar tudo     
                </button>

            </ButtonGroup>

        </StyledBox>

    );

}

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.div`
    padding         : 0 1px 0 1px;
    margin          : 5px 0 3px 0;
    text-align      : center;
    font-size       : 1em;

    .btn-dropdown{
        padding         : 6px;  
        line-height     : 1;
        font-size       : 85%;
        background-color: white;
        border          : 1px solid #dee2e6;
    }
`;

//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente precisa estar dentro de um Dropdown de um campo Select."]}
                            componentName  =   "select.Dropdown.Buttons"  />
