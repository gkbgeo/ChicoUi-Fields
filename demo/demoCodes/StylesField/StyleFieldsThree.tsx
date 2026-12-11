import { StylesColumn } from "../styles/StylesColumn";
import styled from "styled-components";
import { checker, FaIcon, file, form, input, select, TOption } from "../../../src";
import { ReactNode } from "react";
import { faPaperclip, faThumbsUp } from "@fortawesome/free-solid-svg-icons";
import { FieldLifecycleStyles } from "../../../src/Components/Fields/FieldLifecycleStyles/FieldLifecycleStyles";
import { FieldStorage } from "../../../src/Components/Fields/FieldStorage";
import { getFileExtension, getFileIcon, getFileName, truncateFileName } from "../../../src/Components/Fields/Functions/FileFunctions";
import { mail, number } from "../../../src/Components/Fields/CoreFields/SpecificalInputs/SpecificalInputs";

const ACTIVITIES_OPTIONS = [ 
    { value: "1", description: "Esportes e Aventura" },
    { value: "2", description: "Leitura e Estudos"},
    { value: "3", description: "Cinema e Séries"},
    { value: "4", description: "Jogos Eletrônicos"},
    { value: "5", description: "Culinária e Gastronomia"},
    { value: "6", description: "Música e Dança"},
    { value: "7", description: "Viagens e Turismo"},
    { value: "8", description: "Artesanato e Manuais"}
]

const STATES_OPTIONS = [ 
    { value: "1", description: "São Paulo" },
    { value: "2", description: "Minas Gerais"},
    { value: "3", description: "Rio de Janeiro"},
    { value: "4", description: "Bahia"},
    { value: "5", description: "Santa Catarina"},
    { value: "6", description: "Rio Grande do Sul"},
    { value: "7", description: "Acre"},
    { value: "8", description: "Goiás"}
]

const styles = {display:'flex', color: 'rgb(23, 51, 82)', gap: 10}


function formatActivityDescription(option: TOption): ReactNode {

    return (
        <div style={styles}>
            {option.description}
        </div>
    );
}


function formattDesc(item:TOption, selected: boolean = false):ReactNode {

    const styles        =   {display:'flex', justifyContent: 'center', width: '100%', padding: '4px', cursor:'pointer'}

    return <div style={styles}>
                <div>{item.description}</div>
                <div>{selected ? <FaIcon icon={faThumbsUp}/> : ''}</div>
            </div>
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

const validStyles = {
    border      : "1px solid #168f56",
    boxShadow   : "0 0 0 0.25rem #168f574d",
    background  : "#168f5711"
}

const requiredInvalidStyles = {
    border      : "1px solid #e24f45",
    boxShadow   : "0 0 0 0.25rem rgba(253, 61, 13, 0.25)",
    background  : "rgba(253, 61, 13, 0.07)"
}

const optionalInvalidStyles = {
    border      : "1px solid #d69026",
    boxShadow   : "0 0 0 0.25rem #d6902660",
    background  : "#d6902628"
}

export default function StyleFieldsThree() {

    return (

        <form.Core id="form-select-assembly-three" className="card card-body p-30">

            <FieldLifecycleStyles theme={{
                firstFocusRequiredReady: validStyles,
                refocusRequiredReady: validStyles,
                blurredRequiredReady: validStyles,
                firstFocusRequiredInvalid: requiredInvalidStyles,
                refocusRequiredInvalid: requiredInvalidStyles,
                blurredRequiredInvalid: requiredInvalidStyles,
                firstFocusOptionalInvalid: optionalInvalidStyles,
                refocusOptionalInvalid: optionalInvalidStyles,
                blurredOptionalInvalid: optionalInvalidStyles,
                firstFocusOptionalReady: validStyles,
                refocusOptionalReady: validStyles,
                blurredOptionalReady: validStyles,
                focus: {
                    border      : "1px solid #21a8caf8",
                    boxShadow   : "0 0 0 0.25rem #21a8ca69",
                }
            }}>

                <StylesColumn className="col-md-12" style={{display: 'flex',justifyContent: 'end'}}>
                    <span className="column-span">C</span>
                </StylesColumn>

                <EspecificalFieldStyles className="row">
                    
                    <StylesColumn  className="col-md-6">
                       
                        <input.Storage style={{position:'relative'}}>
                            <input.Box>
                                <input.tool.Clean/>
                            </input.Box>
                            <input.Core 
                                id              =   'name-three' 
                                placeholder     =   "Nome completo"
                                required
                                minLength       =   {6}
                                label           =   {<div><span style={{color: 'tomato'}}>*</span>Nome</div>}>
                            </input.Core>
                        </input.Storage>
                    </StylesColumn>

                    <StylesColumn  className="col-md-6">
                        <select.Storage style={{position:'relative'}}>
                            <select.Box>
                                <select.tool.Selecteds/>
                                <select.tool.Clean/>
                            </select.Box>
                            <select.Core 
                                id              =   'state-three' 
                                placeholder     =   "Selecione..."
                                label           =    {<div>Estado</div>}
                                max             =   {3}
                                min             =   {3}
                                optionsConfig   =   {{options:STATES_OPTIONS}}>
                                {/* Dentro do CORE está o Dropdown */}
                                <select.core.Dropdown>
                                    <select.core.dropdown.Search/>
                                    <select.core.dropdown.Toggle/>
                                    <select.core.dropdown.Options
                                        formattOptionDescriptionFn={formatActivityDescription}/>
                                </select.core.Dropdown>
                            </select.Core>
                        </select.Storage>
                    </StylesColumn>

                    <StylesColumn  className="col-md-6">
                        <checker.Storage style={{position:'relative'}}>
                            <checker.Box>
                                <checker.tool.Clean/>
                            </checker.Box>
                            <checker.Core 
                                id              =   "activities-three" 
                                label           =   {<div><span style={{color: 'tomato'}}>*</span>Atividades que mais gosta</div>}
                                max             =   {3}
                                optionsColumns  =   {3}
                                required
                                stateLogger
                                min             =   {2}
                                optionsConfig   =   {{options:ACTIVITIES_OPTIONS}}>
                            </checker.Core>
                        </checker.Storage>
                    </StylesColumn>

                    <StylesColumn  className="col-md-6">
                        <FieldStorage style={{position: 'relative'}}>
                            <mail.Box>
                                <mail.tool.Clean/>
                            </mail.Box>
                            <mail.Core
                                id          =   "mail-three"
                                stateLogger
                                min         = {23}
                                label       =   {"E-mail mais usado" }>
                            </mail.Core>
                        </FieldStorage>
                    </StylesColumn>

                    <StylesColumn  className="col-md-6">
                        <FieldStorage style={{position: 'relative'}}>
                            <file.Box>
                                <file.tool.Clean/>
                            </file.Box>
                            <file.Core
                                id          =   "file-three"
                                required
                                label       =   {<div></div>}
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


                </EspecificalFieldStyles>

            </FieldLifecycleStyles>

            <div className="col-md-12" style={{display: 'flex',justifyContent: 'end'}}>
                <form.tool.Submit className="btn btn-primary">Enviar</form.tool.Submit>
            </div>

        </form.Core>

    );

}


//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const EspecificalFieldStyles = styled.div`

    .field-storage .display-box{
        min-height      :   50px;   
    }

    .field-box {
        width           : auto;
        position        : absolute;
        top             : 2px;
        right           : 0px;  
        display         : flex;
        color           : #86b7fe;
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