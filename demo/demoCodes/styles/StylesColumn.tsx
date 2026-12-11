import styled from "styled-components";


export const StylesColumn = styled.div`

    display         : flex;
    flex-direction  : column; 
    align-items     : center; 
    justify-content : start;

    &.col-md-6:last-child:nth-child(odd) {
        margin-left : auto;
        margin-right: auto;
    }

    & > :not(.column-span) {
        width: 100%;
    }

    .column-span {
        display         :   inline-flex;
        align-items     :   center;
        justify-content :   center;
        border-radius   :   50%;
        width           :   25px;
        height          :   25px;
        background      :   #a19bacc0;
        color           :   white;      
        font-weight     :   600   ;
    }


`