import styled from "styled-components";

export const ScrollSpy = styled.nav`
  position: sticky;
  top: 1rem;
  z-index: 2;
  display: flex;
  width: fit-content;
  max-width: 100%;
  margin-bottom: 1rem;
  padding: 0.5rem;
  flex-wrap: wrap;
  gap: 0.25rem;
  overflow: visible;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  background: white;

  a {
    padding: 0.4rem 0.75rem;
    border-radius: 4px;
    color: #4c12c8;
    text-decoration: none;
    white-space: nowrap;
  }

  a.active {
    background: #4c12c8;
    color: white;
  }
`;

export const SectionHeading = styled.h5`
  scroll-margin-top: 1rem;
`;
