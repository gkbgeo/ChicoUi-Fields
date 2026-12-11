import { FC, useContext } from "react";
import styled from "styled-components";
import { ComponentRenderingError } from "../RenderingError/ComponentRenderingError";
import { FormContext } from "./Configs/FormContext";
import { TFormBoxPosition, TFormBoxProps } from "./Configs/Form_I&T";

const positionStyles: Record<TFormBoxPosition, string> = {
    "top-left"      : "top: 1rem; left: 1rem;",
    "top-center"    : "top: 1rem; left: 50%; transform: translateX(-50%);",
    "top-right"     : "top: 1rem; right: 1rem;",
    "center-left"   : "top: 50%; left: 1rem; transform: translateY(-50%);",
    "center"        : "top: 50%; left: 50%; transform: translate(-50%, -50%);",
    "center-right"  : "top: 50%; right: 1rem; transform: translateY(-50%);",
    "bottom-left"   : "bottom: 1rem; left: 1rem;",
    "bottom-center" : "bottom: 1rem; left: 50%; transform: translateX(-50%);",
    "bottom-right"  : "bottom: 1rem; right: 1rem;",
};

export const FormBox: FC<TFormBoxProps> = ({ id, position, children, className, ...props }) => {
    const context = useContext(FormContext);

    if (!context) return errorComponent;

    return (
        <StyledBox
            {...props}
            id          =   {id}
            $position   =   {position}
            className   =   {["form-box", className].filter(Boolean).join(" ")}>
            {children}
        </StyledBox>
    );
};

const StyledBox = styled.div<{ $position?: TFormBoxPosition }>`
    display         : flex;
    flex-direction  : column;
    align-items     : stretch;
    gap             : 0.75rem;

    ${({ $position }) => $position
        ? `position: fixed; z-index: 1100; ${positionStyles[$position]}`
        : "position: static;"}
`;

const errorComponent = (
    <ComponentRenderingError
        messages={[
            "Componente renderizado fora do contexto esperado.",
            "Precisa estar dentro de um contexto de formulário (Form)."
        ]}
        componentName="form.Box"
    />
);
