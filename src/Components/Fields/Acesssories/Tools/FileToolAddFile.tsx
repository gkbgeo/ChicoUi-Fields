import { FC, useContext } from "react";
import styled from "styled-components";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { TFieldToolCharCountProps } from "./Configs/FieldTools_I&T";
import { FieldContext } from "../../Configs/FieldContext";
import { FaIcon } from "../../../Utils/Icons/FaIcon";
import { faPlus } from "@fortawesome/free-solid-svg-icons";

export const FieldToolAddFile:FC<TFieldToolCharCountProps> = ({...props}) => {

    const { fieldStore }        = useContext(FieldContext);
    const state                 = fieldStore

    if (!state) return null

    const handleClickAdd = () => {
        state.elementRef?.click()
    }

    const field  = state?.field.toUpperCase()  
    if (field !== 'FILE') return errorComponent;

    const value         =   state.value
    const shouldRender  =   value && value.length < Number(state.maxFiles || 1) 
    if (!shouldRender) return null;

    return (
        
        <StyledBox className='field-tool-add-file field-tool' {...props}>

            {value && value.length < Number(state.maxFiles || 1) 
            && !state.disabled 
            &&  <div style   = {{  position    : 'relative'}} >
                    <button onClick     =   {handleClickAdd}
                            type        =   "button"
                            className   =   'add-file-btn'>
                    <FaIcon icon={faPlus} />
                    </button>
                </div>}

        </StyledBox>

    );
}

export const AddFile = FieldToolAddFile

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------

const StyledBox= styled.div`
    font-size       :   .7rem               ;
    height          :   auto                ;
    padding         :   2px 4px 2px 4px     ;
    border-radius   :   3px                 ;
    margin          :   3px 1px 1px 1px     ;   
`

//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente precisa estar dentro de um contexto de campo File."]}
                            componentName  =   "field.tool.AddFile"  />
