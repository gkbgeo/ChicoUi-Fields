import { useContext, useState } from "react";
import styled from "styled-components";
import { useShallow } from "zustand/react/shallow";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { useFormFieldStore } from "../../../Fields/GlobalStates/FormFieldStore";
import { FormContext } from "../../Configs/FormContext";
import {
    TFormToolValidationSummaryProps,
} from "../../Configs/Form_I&T";
import { focusField } from "../../Functions/FormValidation";
import { FormToolCloseButton } from "./FormToolCloseButton";

export const FormToolValidationSummary: React.FC<TFormToolValidationSummaryProps> = ({
    className,
    ...props
}) => {
    const [dismissed, setDismissed] = useState(false);
    const context = useContext(FormContext);
    const fields = useFormFieldStore(useShallow((state) =>
        Object.values(state.formFields).filter(
            (field) => field.form === context?.formId && field.shouldRender
        )
    ));

    if (!context) return errorComponent;

    const invalidFields = fields.filter((field) => !field.ready);
    if (dismissed || !context.submitAttempted || invalidFields.length === 0) return null;

    return (
        <StyledBox
            {...props}
            className   =   {["form-tool-validation-summary", "form-tool", className].filter(Boolean).join(" ")}
            role        =   "alert"
            aria-live   =   "polite"
        >
            <FormToolCloseButton
                ariaLabel="Fechar resumo de validação"
                onClose={() => setDismissed(true)}
            />
            <p>Revise os seguintes campos antes de continuar:</p>
            <ul>
                {invalidFields.map((field) => (
                    <li key={field.id}>
                        <button type="button" onClick={() => focusField(field)}>
                            {field.label || field.name || field.id}
                        </button>
                    </li>
                ))}
            </ul>
        </StyledBox>
    );
};

const StyledBox = styled.div`
    position        : relative;
    width           : 100%;
    max-height      : calc(100vh - 2rem);
    overflow-       : auto;
    padding         : 1rem;
    padding-right   : 2.5rem;
    border          : 2px solid #e2d5d4;
    border-radius   : 8px;
    background      : #fff6f5;
    color           : #7c211d;
    

    p {
        margin          : 0 0 0.5rem;
        font-weight     : 600;
    }

    ul {
        margin          : 0;
        padding-left    : 0.25rem;
        list-style      : none;

        li {
            width           : 100%;

            button {
                padding         : 6px;
                border          : 0;
                border-radius   : 4px;
                color           : inherit;
                text-align      : left;
                cursor          : pointer;
                width           : 100%;
                margin          : 0.25rem 0;
                padding         : 0.25rem 0.5rem;
        
                &:hover {
                    background  : #b87b6f;
                    color       : white;
                }
            }
        }

    }

`;

const errorComponent = (
    <ComponentRenderingError
        messages={[
            "Componente renderizado fora do contexto esperado.",
            "Precisa estar dentro de um contexto de formulário (Form)."
        ]}
        componentName="form.tool.ValidationSummary"
    />
);
