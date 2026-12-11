import styled from "styled-components";


export const StyledCodeViewer = styled.div`
  details {
    overflow      : hidden;
    border-radius : 6px;
    background    : white;
  }

  summary {
    padding     : 12px 16px;
    cursor      : pointer;
    font-weight : 600;
    color       : #a7b4c0;
  }

  details[open] summary {
    border-bottom: 1px solid #dee2e6;
  }

  p {
    margin: 12px 16px;
  }
`;