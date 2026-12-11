import { useContext} from "react";
import styled from "styled-components";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { TClonableFieldsResumeProps } from "../../Configs/ClonableFields_I&T";
import { ClonableFieldsContext } from "../../Configs/ClonableFieldsContext";


export const ClonableFieldsToolResume:React.FC<TClonableFieldsResumeProps> = (props) => {

    const clonableFieldsContext      =   useContext(ClonableFieldsContext);

    if (!clonableFieldsContext) return errorComponent;

    const { filteredRows, rows } = clonableFieldsContext;
    const summary = filteredRows === undefined
      ? `Mostrando todas as ${rows.length} linhas de campo.`
      : filteredRows.length === 0
        ? "Não há resultados para esta filtragem."
        : `Mostrando ${filteredRows.length} de ${rows.length} linhas de campo.`;

    return (

      <StyledBox {...props} className = {["clonable-fields-resume", props.className].filter(Boolean).join(" ")} >

        <div>

          <p>{summary}</p>

        </div>

      </StyledBox> 

    );

}

export const ResumeClones = ClonableFieldsToolResume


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
//                                  COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[ "Componente renderizado fora do contexto esperado.", 
                                                   "Este componente precisa estar dentro de um contexto de grupo de campos (clonableFields.Storage)."]}
                            componentName   =   "field.LeftRoot"  />;