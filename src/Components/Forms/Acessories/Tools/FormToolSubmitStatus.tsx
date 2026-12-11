import { useContext, useEffect, useState } from "react";
import styled from "styled-components";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { FormContext } from "../../Configs/FormContext";
import { TFormToolSubmitStatusProps } from "../../Configs/Form_I&T";
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons/faCheckCircle";
import { faExclamationCircle } from "@fortawesome/free-solid-svg-icons/faExclamationCircle";
import { FaIcon } from "../../../..";
import { FormToolCloseButton } from "./FormToolCloseButton";

export const FormToolSubmitStatus: React.FC<TFormToolSubmitStatusProps> = ({
    className,
    ...props
}) => {
    const context = useContext(FormContext);
    const [dismissed, setDismissed] = useState(false);

    useEffect(() => {
        setDismissed(false);
    }, [context?.submitAttemptCount, context?.submitStatus]);

    if (!context) return errorComponent;
    if (dismissed || context.submitStatus === "idle") return null;

    const message = context.submitMessage || statusMessages[context.submitStatus];

    return (
        <StyledBox
            {...props}
            $status         =   {context.submitStatus}
            className       =   {["form-tool-submit-status", "form-tool", className].filter(Boolean).join(" ")}
            role            =   {context.submitStatus === "error" ? "alert" : "status"}
            aria-live       =   {context.submitStatus === "error" ? "assertive" : "polite"}>

            <FormToolCloseButton
                ariaLabel="Fechar estado de envio"
                onClose={() => setDismissed(true)}
            />
            {message}
            
        </StyledBox>
    );
};

const statusMessages = {
    loading : <><span className="spinner" aria-hidden="true"></span><span>Enviando formulário...</span></>,
    success : <><FaIcon className="status-icon" icon={faCheckCircle} /> <span>Formulário enviado com sucesso.</span></>,
    error   : <><FaIcon className="status-icon" icon={faExclamationCircle} /> <span>Não foi possível enviar o formulário.</span></>,
};

const statusColors = {
    loading : "#234a75",
    success : "#225b2d",
    error   : "#7c211d",
};

const StyledBox = styled.div<{
    $status: "loading" | "success" | "error";
}>`
    position        : relative;
    display         : flex;
    align-items     : center;
    gap             : 0.65rem;
    width           : 100%;
    padding         : 1rem;
    padding-right   : 2.5rem;
    border          : 2px solid;
    border-radius   : 8px;
    box-shadow      : 0 4px 16px rgba(0, 0, 0, 0.12);

    ${({ $status }) => {
        switch ($status) {
            case "loading":
                return "border-color: #9dbbe0; background: #f0f6ff; color: #234a75;";
            case "success":
                return "border-color: #9ac9a5; background: #effaf1; color: #225b2d;";
            case "error":
                return "border-color: #e2a4a0; background: #fff3f2; color: #7c211d;";
        }
    }}

    .spinner {
        flex            : 0 0 1rem;
        width           : 1rem;
        height          : 1rem;
        border          : 2px solid currentColor;
        border-right-color: transparent;
        border-radius   : 50%;
        animation       : form-submit-spin 0.75s linear infinite;
    }

    .status-icon {
        color: ${({ $status }) => statusColors[$status]};
    }

    @keyframes form-submit-spin {
        to { transform: rotate(360deg); }
    }
`;

const errorComponent = (
    <ComponentRenderingError
        messages={[
            "Componente renderizado fora do contexto esperado.",
            "Precisa estar dentro de um contexto de formulário (Form)."
        ]}
        componentName="form.tool.SubmitStatus"
    />
);
