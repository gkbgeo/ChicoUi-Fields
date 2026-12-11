import styled from "styled-components";

export const StyledCompositions = styled.div`
  display   : flex;
  flex-wrap : wrap;

  & > * {
    flex      : 0 0 auto;
    min-width : 0;
  }

  .tools-box {
    display         : flex;
    justify-content : end;
    width           : auto;
    font-size       : 14px;
    opacity         : 0;  

    .field-tool {
        color: #8564bef8 !important;
    }
  }

  .top-field {
    display     : flex;
    width       : 100%;

    label {
      width     : 100%;
      padding   : 0 0 1px 4px;
    }

    .tools-box {
      opacity   : 1;
    }


    .field-tool-validation {
      position  : relative;

      div {
        position: absolute;
        top     : 16px;
        left    : -15px;
      }
    }
  }

  .field-storage {

    .field-core-display-container {
      background    : white;
    }

    &:hover .tools-box {
      opacity       : 1;
      visibility    : visible;
    }

    // &.focused .field-core-display-container {
    //   border-color  : #8564bef8;
    //   outline       : 0;
    //   box-shadow    : 0 0 0 0.25rem #8564be44;
    // }
  }
`;
