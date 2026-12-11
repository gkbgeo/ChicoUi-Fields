import { useContext} from "react";
import styled from "styled-components";
import { FaIcon } from "../../../Utils/Icons/FaIcon";
import { faEraser } from "@fortawesome/free-solid-svg-icons";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { useFormFieldStore } from "../../../Fields/GlobalStates/FormFieldStore";
import { eraserValueField } from "../../../Fields/Acesssories/Tools/Functions/Functions";
import { TGroupRowToolCleanProps } from "../../Configs/ClonableFields_I&T";
import { ClonableFieldsContext } from "../../Configs/ClonableFieldsContext";

export const ClonableFieldsToolClean:React.FC<TGroupRowToolCleanProps> = ({
    icon, 
    title = 'Limpar os campos', 
    ...props 
}) => {

    const clonableFieldsContext         =   useContext(ClonableFieldsContext);
    const { formId, clonableName }      =   clonableFieldsContext;
    const getFieldsByClonable           =   useFormFieldStore(state => state.getFieldsByClonable);
    const updateFieldInternally         =   useFormFieldStore(state => state.updateFieldInternally);
    
    if (!clonableFieldsContext) return errorComponent;

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        getFieldsByClonable(clonableName, formId).map(field => {
            eraserValueField(updateFieldInternally, field.id || '', field.field);
        })  
    };

    return (
        <StyledBox className="clonable-fields-tool-clean clonable-fields-tool" {...props}>
            {icon ?? <FaIcon icon={faEraser} titleBody={title} onClick={handleClick}/>}
        </StyledBox>
    );

}

export const CleanClones = ClonableFieldsToolClean

//--------------------------------------------------------------------------------
//                                   ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.div`
  div {
    margin: 2px 0 0 20px ;
  }
  p {
    margin: 2px;
  }
`;
 
//--------------------------------------------------------------------------------
//                          COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente precisa estar dentro de um contexto de grupo de campos (clonableFields.Storage)."]}
                            componentName  =   "clonableFields.tool.Clean"  />
