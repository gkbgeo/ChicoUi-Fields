import styled from "styled-components";

export const FormStyles = styled.div`
  display: grid;
  gap: 1.25rem;

  .field-storage label {
    color: #344054;
    font-weight: 600;
  }

  .field-storage .display-box {
    min-height: 48px;
    border: 1px solid #d7deea !important;
    border-radius: 9px;
    background: #fff;
    transition: border-color 150ms ease, box-shadow 150ms ease;
  }

  .field-storage.focused .display-box {
    border-color: #7653c8 !important;
    outline: 0;
    box-shadow: 0 0 0 3px rgb(118 83 200 / 14%);
  }

  .group-field-container {
    padding: 1rem;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    background: #f8f9fc;
  }

  .clonable-tools {
    display       : flex;
    flex-wrap     : wrap;
    align-items   : center;
    gap           : 0.2rem;
    margin-bottom : 0.2rem;
  }

  .group-field-box {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: stretch;
    gap: 1rem;
    width: 100%;
  }

  .group-field-box > .field-storage {
    width: 100%;
    min-width: 0;
  }

  .group-field-box > .field-storage:last-child:nth-child(odd) {
    grid-column: 1 / -1;
    width: calc(50% - 0.5rem);
    justify-self: center;
  }

  .group-field-container .group-row {
    display: grid !important;
    grid-template-columns: minmax(0, 1fr) 40px 40px;
    gap: 0.75rem;
  }

  .group-field-container .group-row > .group-field-box {
    grid-column: 1 / -1;
  }

  .group-field-container .group-row-actions {
    display: contents;
  }

  .group-field-container .clonable-fields-row-tool-clean {
    grid-column: 2;
    justify-self: end;
  }

  .group-field-container .group-row-remove {
    grid-column: 3;
    justify-self: end;
  }

  .clonable-fields-tool-add-row,
  .clonable-fields-tool-clean {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 40px;
    padding: 0.55rem 0.9rem;
    border: 0;
    border-radius: 8px;
    background: #6546b8;
    color: #fff;
    font-weight: 600;
    cursor: pointer;
    transition: background 150ms ease, transform 150ms ease;
  }

  .clonable-fields-tool-clean > .faicon-box {
    margin: 0;
    color: inherit;
  }

  .clonable-fields-tool-add-row:hover,
  .clonable-fields-tool-clean:hover {
    background: #51369b;
    transform: translateY(-1px);
  }

  .clonable-fields-row-tool-clean,
  .group-row-remove .remove-group {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    padding: 0;
    border: 0;
    border-radius: 8px;
    background: #b54747;
    color: #fff;
    cursor: pointer;
    transition: background 150ms ease, transform 150ms ease;
  }

  .clonable-fields-row-tool-clean > .faicon-box {
    margin: 0;
    color: inherit;
  }

  .clonable-fields-row-tool-clean:hover,
  .group-row-remove .remove-group:hover {
    background: #963b3b;
    transform: translateY(-1px);
  }

  .groupfield-filter input {
    min-height: 40px;
    padding: 0.5rem 0.75rem;
    border: 1px solid #d7deea;
    border-radius: 8px;
  }

  .groupfield-resume {
    color: #667085;
    font-size: 0.875rem;
  }

  .group-row-tool {
    justify-self: start;
    color: #b54747;
    cursor: pointer;
  }

  @media (max-width: 767.98px) {
    .group-field-box {
      grid-template-columns: minmax(0, 1fr);
    }

    .group-field-box > .field-storage:last-child:nth-child(odd) {
      grid-column: auto;
      width: 100%;
    }
  }
`;
