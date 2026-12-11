import { useContext } from "react";
import styled from "styled-components";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { TClonableFieldsAddGroupProps } from "../../Configs/ClonableFields_I&T";
import { ClonableFieldsContext } from "../../Configs/ClonableFieldsContext";

export const ClonableFieldsToolAddRow: React.FC<TClonableFieldsAddGroupProps> = ({ children, ...props }) => {

  const clonableFieldsContext   = useContext(ClonableFieldsContext);
  const { handleAddGroup }      = clonableFieldsContext;
  
  if (!clonableFieldsContext) return errorComponent

  const shouldRender = clonableFieldsContext.rows.length < clonableFieldsContext.maxGroups;
  if (!shouldRender) return null;

  return <StyledBox className="clonable-fields-tool-add-row clonable-fields-tool" onClick={handleAddGroup} type="button" {...props}>
              {children}
          </StyledBox>;
};

export const AddRow = ClonableFieldsToolAddRow

//--------------------------------------------------------------------------------
//                                   ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.button`
`;

//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente deve ser usado dentro de uma linha de grupo de campos clonáveis."]}
                            componentName  =   "clonableFields.AddRow"  />

