import { FC, useContext} from "react";
import { styled } from "styled-components";
import { FieldContext } from "../../Configs/FieldContext";
import { DropdownContext } from "./Configs/DropdownContext";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { getFileExtension, getFileIcon, getFileName } from "../../Functions/FileFunctions";


export const FileDropdownTray: FC<React.HTMLAttributes<HTMLDivElement>> = ({
  ...props
}) => {

    const context           =   useContext(FieldContext);
    const drpDwnContext     =   useContext(DropdownContext)
    const state             =   context.fieldStore;

    if (!drpDwnContext || drpDwnContext.type !== "dropdown" || state.field !== 'file') {
        return errorComponent
    }
    
    // Se não houver results ou array vazio, podemos evitar renderizar a lista vazia
    const files           = state?.value || [];
    const shouldRender    = files.length > 0

    if (!shouldRender) return null

    if (!state) return null
  
    const handleExcludeFile = (e: React.MouseEvent, indexToRemove: number) => {
      e.stopPropagation();
      const updatedFiles = state.value.filter((_: never, index: number) => index !== indexToRemove);
      context.updateFieldInternally(state.id, { value: updatedFiles, fileValueMode: 'replace' }, 'file');
    };
  

  return (

    <StyledBox  id          =   'list-results-container'
                {...props}
                className   =   {['list-results-container', props.className].filter(Boolean).join(' ')}>

        <ListResultsTitle className='list-results-title'>
            <div>
                Arquivos Adicionados
            </div>
        </ListResultsTitle>

        <ListResultsContent className="list-results-content">

          {files.map((file:File, index:number) => (
            <FileItem key={index} onClick={(e) => handleExcludeFile(e, index)} title="Clique para remover!" >
              <div className="icon-file">
                  {getFileIcon(file)}
              </div>
              <div className="file-infos">
                  <p title={file.name} data-bs-toggle="tooltip">{getFileName(file)}</p>
                  <p>{(file.size / (1024 * 1024)).toFixed(2)}Mb | {getFileExtension(file)}</p>
              </div>
            </FileItem>
          
            ))}
                  
        </ListResultsContent>

    </StyledBox>

  );

};


//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.div`
  width           : 100%;
  margin          : 0;
  padding         : 0;
  listStyle       : none;
  maxHeight       : 200px;
  overflowY       : auto;
  background      : white;
  border-radius   : 4px;
  width           : 100%;
  padding         : 5px;
`

const FileItem = styled.div`
  display       : flex;
  padding       : 4px;
  gap           : 8px;
  border-radius : 2px;

  &:hover {
    background  : #ff967c;
    color: white;
  }

  .icon-file {
    display         : flex;
    justify-content : center;
    align-items     : center;
    margin          : 2px;
    cursor          : default;
  }

  p {
    font-size: clamp(11px, 2vw, 14px);
    margin: 0 5px;
  }

  .file-infos {
    width: 100%;
  }

  .exclude-file {
    color           : tomato;
    opacity         : 0.2;
    position        : relative;
    z-index         : 12;
    display         : flex;
    justify-content : center;
    align-items     : center;
    margin          : 2px;
    cursor          : pointer;

    &:hover {
      opacity       : 0.8;
    }
  }
`
const ListResultsTitle = styled.div`
    display         :   flex                ;
    padding         :   10px                ;
    background      :  rgb(224, 224, 224)          ;          
    justify-content :   space-between       ;
    border-radius   :   4px 4px 0 0         ;
    font-weight     :   bold                ;
    color           :   white               ;
    
    .button-close-results{
        color            :   white           ;
        height           :   25px            ;
        width            :   20px            ;
        text-align       :   end             ;
        font-size        :   1rem            ;

        .faicon-box {
            padding     :   0               ;
        }

        :hover{
            color   :   #2e6599           ;
            cursor  :   pointer             ;
        }  
    }
`
const ListResultsContent = styled.ul`
  list-style    : none;
  padding       : 4px;
  display       : flex;
  gap           : 3px;
  flex-wrap     : wrap;
  margin-bottom : 0px !important;

  li {
    min-width     : 100px;
    border-radius : 4px;
    padding       : 5px;
  }
`

//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages       =   {[ "Componente renderizado fora do contexto esperado.", 
                                                  "Este componente deve ser usado dentro do Dropdown de um campo File."]}
                            componentName  =   "search.DropdownRoot"  />