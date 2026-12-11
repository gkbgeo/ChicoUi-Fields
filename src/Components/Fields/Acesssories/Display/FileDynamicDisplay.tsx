import { useContext, FC  } from "react";
import styled from "styled-components";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { faPlus, faXmarkCircle } from "@fortawesome/free-solid-svg-icons";
import { FaIcon } from "../../../Utils/Icons/FaIcon";
import { TFileDisplayDynamicProps } from "./Config/Display_I&T";
import { FieldContext } from "../../Configs/FieldContext";


export const FileDisplayDynamic: FC<TFileDisplayDynamicProps> = ({children, generateFileContentFn, ...props}) => {

  const context   = useContext(FieldContext);
    
  if (!context) return errorComponent

  const state     = context.fieldStore;

  if (!state) return null

  const files = state?.value || []

  const handleClickAdd = () => {
    state.elementRef?.click()
  }

  const handleExcludeFile = (e: React.MouseEvent, indexToRemove: number) => {
    e.stopPropagation();
    const updatedFiles = files.filter((_: never, index: number) => index !== indexToRemove);
    context.updateFieldInternally(state.id, { value: updatedFiles, fileValueMode: 'replace' }, 'file');
  };

  const handleFileClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  return (

    <StyledBox className='display-dynamic-container file-display-dynamic-container'  {...props}>

      <DisplayLayout>
        <div className="file-field-display">
          {files.length > 0 ? (
            generateFileContentFn ? (
              <FileList className="file-list">
                {files.map((file: File, index: number) => (
                  <FileItem onClick={handleFileClick} key={index} className="file-item">
                    <div className="exclude-file" style={{ display: 'flex', justifyContent: 'center' }}>
                      <FaIcon icon={faXmarkCircle} onClick={(e) => handleExcludeFile(e, index)} />
                    </div>
                    {generateFileContentFn(file)}
                  </FileItem>
                ))}
              </FileList>
            ) : (
              <div>{children}</div>
            )
          ) : (
            <FileDisplayEmpty className="file-display-empty">
              {props.placeholder ||'Clique ou arraste até aqui!'}
            </FileDisplayEmpty>
          )}
        </div>

        {files.length > 0 && files.length < Number(state.maxFiles || 1) && !state.disabled && (
          <AddFile className='add-file'>
            <button
              onClick     = {handleClickAdd}
              type        = "button"
              className   = "add-file-btn"
              aria-label  = "Adicionar arquivo" >
              <FaIcon icon={faPlus} />
            </button>
          </AddFile>
        )}
      </DisplayLayout>
    </StyledBox>
  );


};

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const DisplayLayout = styled.div`
  width           : 100%;
  height          : auto;
  display         : flex;
  align-items     : stretch;
  gap             : 8px;

  .file-field-display {
    width           : 100%;
    flex            : 1 1 auto;
    min-width       : 0;
    height          : auto;
  }
`
const AddFile = styled.div`
  flex            : 0 0 auto;
  align-self      : stretch;
  display         : flex;
  align-items     : center;
  justify-content : center;
  min-height      : 30px;

  .add-file-btn {
    height          : 100%;
    width           : 30px;
    display         : flex;
    align-items     : center;
    justify-content : center;
    border          : 0;
    border-radius   : 0 5px 5px 0;
    cursor          : pointer;
  }
`
const FileList = styled.div`
  width           : 100%;
  min-width       : 0;
`
const FileItem = styled.div`
  position        : relative;
  display         : flex;
  flex-direction  : column;
  align-items     : center;
  box-sizing      : border-box;
  width           : 100%;
  min-width       : 0;
  height          : 108px;
  padding         : 4px;
  border          : 2px dashed #bdbdbdad;
  border-radius   : 5px;

  &:hover {
    background: #e5e5e5ad;

    .exclude-file {
      opacity: 1;
    }
  }

  .exclude-file {
    position        : absolute;
    z-index         : 12;
    top             : 0;
    right           : 0;
    display         : flex;
    justify-content : center;
    align-items     : center;
    margin          : 2px;
    color           : tomato;
    opacity         : 0;
    cursor          : pointer;
  }
`
const FileDisplayEmpty = styled.div`
  padding     : 4px;
  display     : flex; 
  align-items : center;
  gap         : 8px;

  .no-file-info {
    width     : 100%;
    height    : 50px; 
    display: flex;
    align-items: center;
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

  &.file-display-dynamic-box {
    height        : auto;
    box-sizing    : border-box;
  }

  padding       : 2px;
  width         : 100%;
  border-radius : 6px;
`;     

//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente precisa estar dentro de um contexto de campo File"]}
                            componentName  =   "file.DinamicDisplay"  />