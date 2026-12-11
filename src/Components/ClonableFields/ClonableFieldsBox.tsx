import styled from "styled-components";
import { useContext } from "react";
import { ComponentRenderingError } from "../RenderingError/ComponentRenderingError";
import { ClonableFieldsBoxProps } from "./Configs/ClonableFields_I&T";
import { ClonableFieldsContext } from "./Configs/ClonableFieldsContext";

export const ClonableFieldsBox: React.FC<ClonableFieldsBoxProps> = ({ children, ...props }) => {
    
  const context = useContext(ClonableFieldsContext);

  if (!context) return errorComponent;

  return  <StyledBox {...props} className="group-field-box">
            {children}
          </StyledBox>;
  
};

export const ClonablepBox = ClonableFieldsBox

//--------------------------------------------------------------------------------
//                                   ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.div`
  display : flex;
`;
  
//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                             messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                     "Este componente precisa estar dentro de um contexto de grupo de campos."]}
                             componentName  =   "clonableFields.Box"  />