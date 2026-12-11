import styled from "styled-components";

export const StyledDemoSection = styled.section`
  display     : grid;
  gap         : 20px;
  background  : white;
  padding     : 40px;
  border-radius: 8px;

  > * {
    min-width: 0;
  }

  form {
    margin-bottom: 40px;
  }

  p {
    margin: 10px !important;
  }


`;