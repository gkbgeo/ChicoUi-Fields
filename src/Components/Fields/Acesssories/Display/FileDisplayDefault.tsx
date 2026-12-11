import { FC, useContext } from "react";
import { TFileDisplayDynamicProps } from "./Config/Display_I&T";
import { FieldContext } from "../../Configs/FieldContext";
import styled from "styled-components";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";

const formatFileName = (name: string) => name.length > 10 ? `${name.slice(0, 10)}...` : name;

export const FileDisplayDefault: FC<TFileDisplayDynamicProps> = ({...props}) => {

  const context   = useContext(FieldContext);
    
  if (!context) return errorComponent

  const state     = context.fieldStore;

  if (!state) return null

  const files = (state?.value || []) as File[]

  

  return (

    <StyledBox className = {`display-default-container file-display-default-container field-display-box`} {...props}>

      <div className="file-field-display"  style={{ width: '100%'}}>

        {files.length > 0 ? (

          <FileDisplayFilled>
              {props.displayManegeFn 
                  ? props.displayManegeFn(state) 
                  :   <div className= "file-info">
                          <div className="file-list">
                            {files.map((f, index) => (
                              <span key={`${f.name}-${index}`} className="file-item" title={f.name}>
                                {formatFileName(f.name)}
                                {index < files.length - 1 && (
                                  <span className="file-separator"> | </span>
                                )}
                              </span>
                            ))}
                          </div>
                      </div>}
          </FileDisplayFilled>

       
        ) : (
          <FileDisplayEmpty className="file-display-empty">
            { props.placeholder || "Clique ou arraste até aqui!"}
          </FileDisplayEmpty>
        )}

      </div>
    </StyledBox>
  );


};

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const FileDisplayFilled = styled.div`
    display           : flex;
    padding           : 4px;
    gap               : 8px;
    border-radius     : 2px;
    align-items       : center;
    justify-content   : center;


    .file-info .file-list {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px;
      line-height: 1.4;
    }

    .file-info .file-item {
      white-space: nowrap; /* impede que "arquivo 1 ..." quebre no meio */
    }

    .file-info .file-separator {
      opacity: 0.6;
      margin-left: 4px;
    }

}`

const FileDisplayEmpty = styled.div`
  padding     : 4px;
  display     : flex; 
  align-items : center;
  gap         : 8px;

  .no-file-info {
    width       : 100%;
    height      : 50px; 
    display     : flex;
    align-items : center;

    div {
      font-size : clamp(11px, 2vw, 14px);
      margin    : 0 5px;
      text-align: center;
      width     : 100%;
      color     : grey;
    }
  
  }
`
const StyledBox = styled.div`
  padding         : 2px;
  width           : 100%;
  border-radius   : 6px;
  align-items     : center;
  justify-content : center;
`;     

//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente precisa estar dentro de um contexto de campo File"]}
                            componentName  =   "file.DefaultDisplay"  />