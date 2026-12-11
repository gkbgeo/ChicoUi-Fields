import { useContext, useState } from "react";
import styled from "styled-components";
import { useShallow } from "zustand/react/shallow";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { useFormFieldStore } from "../../../Fields/GlobalStates/FormFieldStore";
import { FormContext } from "../../Configs/FormContext";
import { TFormToolProgressProps } from "../../Configs/Form_I&T";
import { FormToolCloseButton } from "./FormToolCloseButton";

export const FormToolProgress: React.FC<TFormToolProgressProps> = ({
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
    if (dismissed || fields.length === 0) return null;

    const requiredProgress = calculateProgress(fields.filter((field) => field.required));
    const optionalProgress = calculateProgress(fields.filter((field) => !field.required));

    return (
        <StyledBox
            {...props}
            className   ={["form-tool-progress", "form-tool", className].filter(Boolean).join(" ")}
            role        ="status"
            aria-live   ="polite">
                <FormToolCloseButton
                    ariaLabel="Fechar progresso do formulário"
                    onClose={() => setDismissed(true)}
                />
             <div>Progressão do formulário</div>   
            <ProgressGroup className="required-progress">
                <ProgressLabel>
                    <span>Obrigatórios</span>
                    <span>
                        {requiredProgress.total > 0
                            ? `${requiredProgress.ready}/${requiredProgress.total} (${requiredProgress.percentage}%)`
                            : "nenhum"}
                    </span>
                </ProgressLabel>
                {requiredProgress.total > 0 && (
                    <progress
                        aria-label="Percentual de campos obrigatórios prontos"
                        max={100}
                        value={requiredProgress.percentage}
                    />
                )}
            </ProgressGroup>

            <ProgressGroup className="optional-progress">
                <ProgressLabel>
                    <span>Opcionais</span>
                    <span>
                        {optionalProgress.total > 0
                            ? `${optionalProgress.ready}/${optionalProgress.total} (${optionalProgress.percentage}%)`
                            : "nenhum"}
                    </span>
                </ProgressLabel>
                {optionalProgress.total > 0 && (
                    <progress
                        aria-label="Percentual de campos opcionais prontos"
                        max={100}
                        value={optionalProgress.percentage}
                    />
                )}
            </ProgressGroup>
        </StyledBox>
    );
};

function calculateProgress(fields: { ready: boolean }[]) {
    const ready = fields.filter((field) => field.ready).length;
    const total = fields.length;

    return {
        ready,
        total,
        percentage: total === 0 ? 0 : Math.round((ready / total) * 100),
    };
}

const StyledBox = styled.div`
    position        : relative;
    display         : grid;
    gap             : 0.75rem;
    width           : 100%;
    padding         : 1rem;
    padding-right   : 2.5rem;
    border          : 2px solid #d5dfeb;
    border-radius   : 8px;
    background      : #f7faff;
    color           : #234a75;
    box-shadow      : 0 4px 16px rgba(0, 0, 0, 0.12);

`;

const ProgressGroup = styled.div`
    display: grid;
    gap: 0.35rem;

    progress {
        display         : block;
        width           : 100%;
        height          : 0.65rem;
        overflow        : hidden;
        border          : 0;
        border-radius   : 999px;
        appearance      : none;

        &::-webkit-progress-bar {
            border-radius   : 999px;
            background      : #e5eaf0;
        }

        &::-webkit-progress-value {
            border-radius   : 999px;
            background      : #3977b7;
            transition      : width 180ms ease;
        }

        &::-moz-progress-bar {
            border-radius   : 999px;
            background      : #3977b7;
            transition      : width 180ms ease;
        }
    }

    &.optional-progress progress {
        &::-webkit-progress-value,
        &::-moz-progress-bar {
            background: #4a8a62;
        }
    }
`;

const ProgressLabel = styled.div`
    display         : flex;
    justify-content : space-between;
    gap             : 0.75rem;
    font-size       : 0.9rem;

    span:first-child {
        font-weight: 600;
    }
`;

const errorComponent = (
    <ComponentRenderingError
        messages={[
            "Componente renderizado fora do contexto esperado.",
            "Precisa estar dentro de um contexto de formulário (Form)."
        ]}
        componentName="form.tool.Progress"
    />
);
