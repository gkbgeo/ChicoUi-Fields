import styled from "styled-components";

type FormToolCloseButtonProps = {
    ariaLabel: string;
    onClose: () => void;
};

export const FormToolCloseButton: React.FC<FormToolCloseButtonProps> = ({ ariaLabel, onClose }) => (
    <StyledButton
        type="button"
        aria-label={ariaLabel}
        title={ariaLabel}
        onClick={(event) => {
            event.stopPropagation();
            onClose();
        }}
    >
        ×
    </StyledButton>
);

const StyledButton = styled.button`
    position        : absolute;
    top             : 0.4rem;
    right           : 0.45rem;
    display         : flex;
    align-items     : center;
    justify-content : center;
    width           : 1.5rem;
    height          : 1.5rem;
    padding         : 0;
    border          : 0;
    border-radius   : 50%;
    background      : transparent;
    color           : inherit;
    font-size       : 1.25rem;
    line-height     : 1;
    opacity         : 0.55;
    cursor          : pointer;

    &:hover,
    &:focus-visible {
        background  : rgba(0, 0, 0, 0.08);
        opacity     : 0.95;
    }

    &:focus-visible {
        outline: 2px solid currentColor;
    }
`;
