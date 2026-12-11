import styled from "styled-components";
import { FaIcon, field, file, form} from "../../../src";
import { StylesColumn } from "../styles/StylesColumn";
import { CSSProperties } from "@mui/material";
import { faFileExcel, faFileImage, faFilePdf, faFileWord, faPaperclip, IconDefinition } from "@fortawesome/free-solid-svg-icons";
import { ReactNode } from "react";
import { faFile } from "@fortawesome/free-solid-svg-icons/faFile";
import { FieldStorage, FileStorage } from "../../../src/Components/Fields/FieldStorage";
import { FileCore } from "../../../src/Components/Fields/CoreFields/File/FileCore";
import { FileDisplayDynamic } from "../../../src/Components/Fields/Acesssories/Display/FileDynamicDisplay";
import { FieldDisplayBox } from "../../../src/Components/Fields/Acesssories/Display/FieldDisplayBox";

function getFileExtension(file: File): string {
  const fileName = file.name
  const lastDotIndex = fileName.lastIndexOf('.');
  if (lastDotIndex === -1) return ''; // sem extensão
  return fileName.substring(lastDotIndex + 1); // retorna apenas a extensão
}

function getFileIcon(file: File, fontSize: string = '1,3rem'):ReactNode {

  let icon      : IconDefinition  = faPaperclip
  let color     : string          = '#adb5bd'

  const spreadsheetExtensions = ['xls', 'xlsx', 'xlsm', 'xlsb', 'ods', 'csv', 'tsv'];
  const textExtensions        = ['doc', 'docx', 'docm', 'odt'];
  const imageExtensions       = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'tiff', 'tif', 'svg'];

  if (file) {

    const extension = getFileExtension(file)

    if (textExtensions.includes(extension)) {
      icon      = faFileWord
      color     = '#3c82bbff'
    }
    else if (extension.includes('pdf')) {
      icon      = faFilePdf
      color     = '#ff7d00'
    }
    else if (spreadsheetExtensions.includes(extension)) {
      icon      = faFileExcel
      color     = '#4b883fff'
    }
    else if (imageExtensions.includes(extension)) {
      icon      = faFileImage
      color     = '#9e75b1ff'
    }
    else {
      icon      = faFile
      color     = '#504840'
    }
  }
 
  return <FaIcon icon={icon} style={{fontSize, color: `${color}`, cursor:'default'}}/>
 
}

function truncateFileName(name: string, numChar: number = 100)  {
  const characters = Array.from(name);
  return characters.length > numChar ? `${characters.slice(0, numChar).join("")}...` : name;
};

export function getFileName(file: File): string {
  const lastDotIndex = file.name.lastIndexOf('.');
  return lastDotIndex === -1 
    ? file.name 
    : file.name.substring(0, lastDotIndex);
}

function genFileContent(file: File):ReactNode{

    return  <>
                <div className="icon-file">
                    {getFileIcon(file, '3.5rem')}
                </div>
                <div className="title-file-infos">
                    <span title={file.name}>{truncateFileName(getFileName(file))}</span>
                </div>
            </>
}

function genFileContentTwo(file: File):ReactNode{

    return  <div style={{display:'flex'}}>
                <div className="title-file-infos">
                    <span title={file.name}>
                        {truncateFileName(getFileName(file)) } | {getFileExtension(file)} 
                    </span>
                </div>
                <div className="icon-file">
                    {getFileIcon(file, '1.2rem')}
                </div>
            </div>
}

const Tools = () => {
    const style = {position :'absolute', top:'-20px', color: '#0077b6', display:  'flex', justifyContent: 'end'} as CSSProperties
    return  <field.Box style={style}>
                <field.tool.Clean/>
            </field.Box>
}

export default function Files() {

    return (

        <form.Core id="form-files" className="card card-body p-30">

            <FormStyles className="row">

                <StylesColumn  className="col-md-6 column column A">
                    <span className="column-span">A</span>
                    <file.Storage style={{position: 'relative'}}>
                        <file.Core
                            id          =   "file-one"
                            stateLogger
                            placeholder =   {<div style={{color: "grey", textAlign:'center', width:'100%'}}>📎 Clique para carregar seus arquivos!</div>}
                            required
                            label       =   {"Anexos"}
                            maxFiles    =   {6}>
                            <file.core.Dropdown>
                                <file.core.dropdown.Tray/>
                            </file.core.Dropdown>
                        </file.Core>
                    </file.Storage>

                </StylesColumn>

                <StylesColumn  className="col-md-6 column column B">
                    <span className="column-span">B</span>
                    <FileStorage style={{position: 'relative'}}>
                        <Tools/>
                        <FileCore
                            id          =   "file-two"
                            required
                            maxFiles    =   {3}>
                            <FieldDisplayBox >
                                <file.core.display.Dynamic 
                                    placeholder =   {<div style={{color: "grey", textAlign:'center', width:'100%'}}>🗃️🗃️ Carregue seus arquivos 🗃️🗃️</div>}
                                    generateFileContentFn={genFileContent}/>
                            </FieldDisplayBox>
                        </FileCore>
                    </FileStorage>

                </StylesColumn>
            </FormStyles>
           
            <FormStyles className="row" style={{justifyContent:'center'}}>
                <StylesColumn  className="col-md-6 column column C">
                    <br></br>
                    <span className="column-span">C</span>
                    <FieldStorage style={{position: 'relative'}}>
                    <Tools/>
                    <file.Core
                        id          =   "file-three"
                        stateLogger
                        maxFiles    =   {4}>
                        <file.core.Display>
                            <file.core.display.Dynamic 
                                placeholder =   {<div style={{display:'flex', width:'100%', gap: '10px' ,alignItems:'center', justifyContent: 'center'}}>
                                                <div> Clique para carregar seus arquivos!</div>
                                                <div className="icon-paperclip">
                                                    <FaIcon icon={faPaperclip} style={{ fontSize:'1.3rem', color: `#adb5bd`}}/>
                                                </div>
                                            </div>}
                                generateFileContentFn={genFileContentTwo}/>
                        </file.core.Display>
                    </file.Core>
                    </FieldStorage>
                </StylesColumn>
                </FormStyles>
            </form.Core>

  );
}

const FormStyles = styled.div`

    #file-two-field-storage {

        .display-box{
            border          : 3px solid #54ac9d;
            border-radius   : 8px;
            min-height      : 70px;
        }
    }

    .field-storage {

        .display-box{
            border: 3px dashed #ac548a;
        }

        .file-list {
            display         : flex;
            gap             : 4px;

            .file-item {

                .icon-file {
                    display         : flex;
                    flex-shrink     : 0;
                    width           : 100%;
                    height          : 60px;
                    justify-content : center;
                    align-items     : center;
                    margin          : 8px 4px;
                    cursor          : default;
                }

                .title-file-infos {
                    width       : 100%;
                    min-width   : 0;
                    height      : 34px;
                    text-align  : center;
                    font-size   : 0.6rem;
                    line-height : 1.15;

                    span {
                        display       : block;
                        max-width     : 100%;
                        white-space   : normal;
                        overflow-wrap : anywhere;
                        word-break    : break-word;
                    }
                }

            }
        }
    
    }

     #file-three-field-storage {

        .file-list {
            display         : flex;
            flex-direction  : column;
            gap             : 4px;

            .file-item {
                display         : flex;
                flex-direction  : row;
                align-items     : center;
                gap             : 4px;
                width           : 100%;
                height          : 40px;
                max-height      : 40px;
                padding         : 2px 6px;
                overflow        : hidden;
                border          : none !important;
                background      : #e9e0e04f;

                .icon-file {
                    display         : flex;
                    width           : auto;
                    height          : auto;
                    justify-content : center;
                    align-items     : center;
                    margin          : 5px;
                    cursor          : default;
                }

                .title-file-infos {
                    order       : 1;
                    flex        : 1 1 auto;
                    min-width   : 0;
                    width       : auto;
                    height      : auto;
                    text-align  : left;
                    font-size   : 0.8rem;
                    line-height : 1.2;
                    overflow    : hidden;

                    span {
                        display       : block;
                        max-width     : 100%;
                        overflow      : hidden;
                        white-space   : nowrap;
                        text-overflow : ellipsis;
                    }
                }

                .exclude-file {
                    position    : static;
                    order       : 0;
                    flex        : 0 0 auto;
                    margin      : 0;
                }

                > div:not(.exclude-file) {
                    display         : flex;
                    flex            : 1 1 auto;
                    align-items     : center;
                    justify-content : space-between;
                    min-width       : 0;
                    height          : 100%;
                }
            }
        }
    
    }

`