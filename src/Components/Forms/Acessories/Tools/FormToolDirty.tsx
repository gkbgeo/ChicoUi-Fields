import { useContext, useEffect, useState } from "react";
import styled from "styled-components";
import { useShallow } from "zustand/react/shallow";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { useFormFieldStore } from "../../../Fields/GlobalStates/FormFieldStore";
import { FormContext } from "../../Configs/FormContext";
import { TFormToolDirtyProps } from "../../Configs/Form_I&T";
import { focusField } from "../../Functions/FormValidation";
import { FormToolCloseButton } from "./FormToolCloseButton";

export const FormToolDirty: React.FC<TFormToolDirtyProps> = ({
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
    const dirtyFields = fields.filter(
        (field) => !areFieldValuesEqual(field.value, field.valueInitial)
    );

    useEffect(() => {
        if (dirtyFields.length === 0 || typeof window === "undefined") return;

        const warnBeforeUnload = (event: BeforeUnloadEvent) => {
            event.preventDefault();
            event.returnValue = "";
        };

        window.addEventListener("beforeunload", warnBeforeUnload);
        return () => window.removeEventListener("beforeunload", warnBeforeUnload);
    }, [dirtyFields.length]);

    if (!context) return errorComponent;
    if (dismissed || dirtyFields.length === 0) return null;

    return (
        <StyledBox
            {...props}
            className   =   {["form-tool-dirty", "form-tool", className].filter(Boolean).join(" ")}
            role        =   "status"
            aria-live   =   "polite"
        >
            <FormToolCloseButton
                ariaLabel="Fechar aviso de alterações não salvas"
                onClose={() => setDismissed(true)}
            />
            <p>
                {dirtyFields.length === 1
                    ? "Há uma alteração não salva:"
                    : `Há ${dirtyFields.length} alterações não salvas:`}
            </p>
            <ul>
                {dirtyFields.map((field) => (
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

function areFieldValuesEqual(
    current: string | string[] | File[] | undefined,
    initial: string | string[] | File[] | undefined
): boolean {
    if (Array.isArray(current) || Array.isArray(initial)) {
        if ((current !== undefined && !Array.isArray(current))
            || (initial !== undefined && !Array.isArray(initial))) {
            return false;
        }

        const currentValues = Array.isArray(current) ? current : [];
        const initialValues = Array.isArray(initial) ? initial : [];
        if (currentValues.length !== initialValues.length) return false;

        const currentContainsOnlyStrings = currentValues.every((value) => typeof value === "string");
        const initialContainsOnlyStrings = initialValues.every((value) => typeof value === "string");

        if (currentContainsOnlyStrings && initialContainsOnlyStrings) {
            const sortedCurrentValues = currentValues.map(String).sort();
            const sortedInitialValues = initialValues.map(String).sort();
            return sortedCurrentValues.every((value, index) => value === sortedInitialValues[index]);
        }

        return currentValues.every((value, index) => Object.is(value, initialValues[index]));
    }

    return (current ?? "") === (initial ?? "");
}

const StyledBox = styled.div`
    position        : relative;
    width           : 100%;
    max-height      : calc(100vh - 2rem);
    overflow-y      : auto;
    padding         : 1rem;
    padding-right   : 2.5rem;
    border          : 2px solid #e8d59b;
    border-radius   : 8px;
    background      : #fff9e9;
    color           : #694d0b;

    p {
        margin      : 0 0 0.5rem;
        font-weight : 600;
    }

    ul {
        margin          : 0;
        padding-left    : 0.25rem;
        list-style      : none;

        li {
            width: 100%;

            button {
                width           : 100%;
                margin          : 0.25rem 0;
                padding         : 0.25rem 0.5rem;
                border          : 0;
                border-radius   : 4px;
                background      : transparent;
                color           : inherit;
                text-align      : left;
                cursor          : pointer;

                &:hover {
                    background  : #c8a951;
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
        componentName="form.tool.Dirty"
    />
);
