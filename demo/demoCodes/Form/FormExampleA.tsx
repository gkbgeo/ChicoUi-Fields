import { ReactNode, useState } from "react";
import styled from "styled-components";
import { faPaperclip } from "@fortawesome/free-solid-svg-icons";
import { checker, FaIcon, file, form, input, select, TOption } from "../../../src";
import { FieldLifecycleStyles } from "../../../src/Components/Fields/FieldLifecycleStyles/FieldLifecycleStyles";
import { FieldStorage } from "../../../src/Components/Fields/FieldStorage";
import { getFileExtension, getFileIcon, getFileName, truncateFileName } from "../../../src/Components/Fields/Functions/FileFunctions";
import { mail } from "../../../src/Components/Fields/CoreFields/SpecificalInputs/SpecificalInputs";
import { StylesColumn } from "../styles/StylesColumn";

const ACTIVITIES_OPTIONS = [
    { value: "1", description: "Esportes e Aventura" },
    { value: "2", description: "Leitura e Estudos" },
    { value: "3", description: "Cinema e Séries" },
    { value: "4", description: "Jogos Eletrônicos" },
    { value: "5", description: "Culinária e Gastronomia" },
    { value: "6", description: "Música e Dança" },
    { value: "7", description: "Viagens e Turismo" },
    { value: "8", description: "Artesanato e Manuais" },
];

const STATES_OPTIONS = [
    { value: "1", description: "São Paulo" },
    { value: "2", description: "Minas Gerais" },
    { value: "3", description: "Rio de Janeiro" },
    { value: "4", description: "Bahia" },
    { value: "5", description: "Santa Catarina" },
    { value: "6", description: "Rio Grande do Sul" },
    { value: "7", description: "Acre" },
    { value: "8", description: "Goiás" },
];

function formatOptionDescription(option: TOption): ReactNode {
    return <div style={{ display: "flex", color: "rgb(23, 51, 82)", gap: 10 }}>{option.description}</div>;
}

function renderFileContent(fileItem: File): ReactNode {
    return (
        <div style={{ display: "flex" }}>
            <div className="title-file-infos">
                <span title={fileItem.name}>
                    {truncateFileName(getFileName(fileItem))} | {getFileExtension(fileItem)}
                </span>
            </div>
            <div className="icon-file">{getFileIcon(fileItem, "1.2rem")}</div>
        </div>
    );
}

export default function FormExampleA() {
    const [submitted, setSubmitted] = useState(false);

    return (
        <form.Core id="form-example-a" className="card card-body p-30">
            <FieldLifecycleStyles theme={{
                submittedRequiredInvalid: {
                    border          : "1px solid #e24f45",
                    boxShadow       : "0 0 0 0.25rem rgba(253, 61, 13, 0.25)",
                    background      : "rgba(253, 61, 13, 0.07)",
                },
                submittedOptionalInvalid: {
                    border          : "1px solid #d69026",
                    boxShadow       : "0 0 0 0.25rem #d6902660",
                    background      : "#d6902628",
                },
                focus: {
                    border          : "1px solid #458be2",
                    boxShadow       : "0 0 0 0.25rem rgba(13, 110, 253, 0.25)",
                },
            }}>
                <ExampleFields className="row">
                    <StylesColumn className="col-md-6 column column A field-slot">
                        <input.Storage style={{ position: "relative" }}>
                            <input.Box><input.tool.Clean /></input.Box>
                            <input.Core
                                id          =   "form-example-name"
                                placeholder =   "Nome completo"
                                value       =   "Gabriel"
                                required
                                minLength   =   {6}
                                label       =   {<div><span style={{ color: "tomato" }}>*</span>Nome</div>}
                            />
                        </input.Storage>
                    </StylesColumn>

                    <StylesColumn className="col-md-6 column column B field-slot">
                        <select.Storage style={{ position: "relative" }}>
                            <select.Box>
                                <select.tool.Selecteds />
                                <select.tool.Clean />
                            </select.Box>
                            <select.Core
                                id              =   "form-example-state"
                                placeholder     =   "Selecione..."
                                label           =   "Estado"
                                max             =   {3}
                                min             =   {3}
                                optionsConfig   =   {{ options: STATES_OPTIONS }}>
                                <select.core.Dropdown>
                                    <select.core.dropdown.Search />
                                    <select.core.dropdown.Toggle />
                                    <select.core.dropdown.Options
                                        formattOptionDescriptionFn={formatOptionDescription}/>
                                </select.core.Dropdown>
                            </select.Core>
                        </select.Storage>
                    </StylesColumn>

                    <StylesColumn className="col-md-6 column column C field-slot">
                        <checker.Storage style={{ position: "relative" }}>
                            <checker.Box><checker.tool.Clean /></checker.Box>
                            <checker.Core
                                id              =   "form-example-activities"
                                label           =   {<div><span style={{ color: "tomato" }}>*</span>Atividades que mais gosta</div>}
                                max             =   {3}
                                optionsColumns  =   {3}
                                required
                                min             =   {2}
                                optionsConfig   =   {{ options: ACTIVITIES_OPTIONS }}/>
                        </checker.Storage>
                    </StylesColumn>

                    <StylesColumn className="col-md-6 column column D field-slot">
                        <FieldStorage style={{ position: "relative" }}>
                            <mail.Box>
                                <mail.tool.Clean />
                            </mail.Box>
                            <mail.Core
                                id          =   "form-example-mail"
                                stateLogger
                                min         =   {23}
                                label       =   "E-mail mais usado"/>
                        </FieldStorage>
                    </StylesColumn>

                    <StylesColumn className="col-md-6 column column E field-slot">
                        <FieldStorage style={{ position: "relative" }}>
                            <file.Box><file.tool.Clean /></file.Box>
                            <file.Core
                                id      =   "form-example-file"
                                required
                                label   =   {<div><span style={{ color: "tomato" }}>*</span>Anexos</div>}
                                maxFiles=   {4}>
                                <file.core.Display>
                                    <file.core.display.Dynamic
                                        placeholder={
                                            <div className="file-placeholder">
                                                <span>Clique para carregar seus arquivos!</span>
                                                <FaIcon icon={faPaperclip} style={{ fontSize: "1.3rem", color: "#adb5bd" }} />
                                            </div>
                                        }
                                        generateFileContentFn={renderFileContent}
                                    />
                                </file.core.Display>
                            </file.Core>
                        </FieldStorage>
                    </StylesColumn>
                </ExampleFields>
            </FieldLifecycleStyles>

            <form.Box position="bottom-right" style={{width: '300px'}}>
                <form.tool.ValidationSummary />
                <form.tool.Dirty />
                <form.tool.SubmitStatus />
                <form.tool.Progress />
            </form.Box>
            
            <FormActions>
                <div>
                    <form.tool.Clean className="btn btn-secondary">Limpar</form.tool.Clean>
                    <form.tool.Restore className="btn btn-secondary">Restaurar</form.tool.Restore>
                </div>
                <form.tool.Submit
                    className   =   "btn btn-primary"
                    customSubmit={async (fields) => {
                        await new Promise<void>((resolve) => window.setTimeout(resolve, 300));
                        console.info("Envio simulado:", fields);
                        setSubmitted(true);
                    }}>
                    Validar e enviar
                </form.tool.Submit>
            </FormActions>
            {submitted && <p role="status">Envio simulado concluído com sucesso.</p>}
        </form.Core>
    );
}

const ExampleFields = styled.div`
    margin-bottom: 1rem;

    .field-slot {
        position: relative;
        min-width: 0;
    }

    .field-storage .display-box {
        min-height: 50px;
    }

    .field-box {
        position: absolute;
        top: 2px;
        right: 0;
        display: flex;
        width: auto;
        color: #86b7fe;
    }

    #form-example-file-field-storage .file-list {
        display: flex;
        flex-direction: column;
        gap: 4px;
    }

    #form-example-file-field-storage .file-item {
        display: flex;
        align-items: center;
        gap: 4px;
        width: 100%;
        height: 40px;
        max-height: 40px;
        padding: 2px 6px;
        overflow: hidden;
        border: none !important;
        background: #e9e0e04f;
    }

    #form-example-file-field-storage .title-file-infos {
        flex: 1 1 auto;
        min-width: 0;
        overflow: hidden;
        text-align: left;
        font-size: 0.8rem;
        line-height: 1.2;
    }

    #form-example-file-field-storage .title-file-infos span {
        display: block;
        max-width: 100%;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
    }

    #form-example-file-field-storage .icon-file {
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 5px;
    }

    .file-placeholder {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        width: 100%;
    }

`;

const FormActions = styled.div`
    display         : flex;
    justify-content : space-between;
    margin-top      : 1rem;

    button {
        border-radius: 6px;
    }
`;
