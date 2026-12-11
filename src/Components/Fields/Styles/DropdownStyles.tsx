import styled from "styled-components";

export const DropdownStyles = styled.div`
    position      :     absolute;
    z-index       :     999999;
    box-sizing    :     border-box;
    padding-top   :     2px;
    color         :     black;

    .activity-option .option-description > div {
        background-color : #f0f1eb;
        color            : black;
        transition       : background-color 150ms ease, color 150ms ease;
    }

    .activity-option .option-description:hover > div {
        background-color : #e0e1dd;
    }

    .activity-option .group-li.selected .option-description > div {
        background-color : #778da9;
        color            : white;
    }

    .activity-option .group-li.selected .option-description:hover > div {
        background-color : tomato;
    }
`

