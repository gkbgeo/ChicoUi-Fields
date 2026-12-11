import { faQuestionCircle } from '@fortawesome/free-solid-svg-icons';
import styled from "styled-components";
import { FaIcon } from '../../../Utils/Icons/FaIcon';
import { TFieldToolInstructions } from './Configs/FieldTools_I&T';
import { useContext } from 'react';
import { ComponentRenderingError } from '../../../RenderingError/ComponentRenderingError';
import { FieldContext } from '../../Configs/FieldContext';


export const FieldToolInstructions:React.FC<TFieldToolInstructions> = ({children, content, ...props}) => {

    const context               = useContext(FieldContext);
    const { fieldStore}         = useContext(FieldContext);
    const state                 = fieldStore

    if (!state) return null

    if (!context) return errorComponent;

    const shouldRender = !state.readOnly && !state.disabled
    if (!shouldRender) return null;

    return (

        <StyledBox  className="field-tool-instructions field-tool" {...props}>

            {children ??
            <FaIcon icon        =   {faQuestionCircle} 
                    titleHeader =   {'Instruções deste campo'}
                    titleBody   =   {content}
                    position    =   "top"
                    className   =   {"top-field-icons faicon-box"}/>}

        </StyledBox>

    );
}

export const Instructions = FieldToolInstructions


//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.div`
    .faicon-box{
        cursor      :   default        ;
    }
`;

//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente precisa estar dentro de um contexto de campo (Input, Select, Textarea, etc..)."]}
                            componentName  =   "field.tool.Instructions"  />
