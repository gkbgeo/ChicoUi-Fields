import { FC, useContext } from "react"
import { IFieldToolCleanProps } from "./Configs/FieldTools_I&T"
import { FaIcon } from "../../../Utils/Icons/FaIcon"
import { faEraser } from '@fortawesome/free-solid-svg-icons';
import styled from "styled-components";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { eraserValueField } from "./Functions/Functions";
import { FieldContext } from "../../Configs/FieldContext";

export const FieldToolClean: FC<IFieldToolCleanProps> = ({
    children,
    onClick,
    ...props 
}) => {
    
    const context               = useContext(FieldContext);
    const { fieldStore,
        updateFieldInternally}  = context;
    const state                 = fieldStore

    if (!state) return null

    if (!context) return errorComponent;

    const shouldRender = !state.readOnly && !state.disabled && state.value?.length > 0;
    if (!shouldRender) return null;


    const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
        if (onClick) { 
            onClick(state);
        } 
        else { 
            eraserValueField(updateFieldInternally, state.id, state.field);
        }
        
    };

    return (
        <StyledBox className="field-tool-clean field-tool" {...props} onClick={handleClick}>
            {children ?? <FaIcon icon={faEraser} titleBody={"Limpar o campo"} />}
        </StyledBox>
    );
}

export const Clean = FieldToolClean

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.div`
    .faicon-box{
        cursor      :   pointer     ;
    }
`;

//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente precisa estar dentro de um contexto de campo (Input, Select, Textarea, etc..)."]}
                            componentName  =   "field.tool.Clean"  />
