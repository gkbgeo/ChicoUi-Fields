import { useContext, useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { styled } from "styled-components";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { useFormFieldStore } from "../../../Fields/GlobalStates/FormFieldStore";
import { TClonableFieldsFilterProps } from "../../Configs/ClonableFields_I&T";
import { ClonableFieldsContext } from "../../Configs/ClonableFieldsContext";

export const ClonableFieldsToolFilter: React.FC<TClonableFieldsFilterProps> = (props) => {
  const [ filterText, 
          setFilterText]      = useState("");
  const clonableFieldsContext = useContext(ClonableFieldsContext);
  const clonableName          = clonableFieldsContext?.clonableName;
  const formId                = clonableFieldsContext?.formId;
  const setFielteredRows      = clonableFieldsContext?.setFielteredRows;

  const clonableFieldss = useFormFieldStore(
    useShallow((state) => {
      if (clonableName === undefined || formId === undefined) return [];

      return Object.values(state.formFields).filter(
        (field) =>
          field.dataClonable?.clonableName === clonableName &&
          field.form === formId
      );
    })
  );

  useEffect(() => {
    if (!setFielteredRows) return;

    if (filterText.trim().length === 0) {
      setFielteredRows((previous: number[] | undefined) =>
        previous === undefined ? previous : undefined
      );
      return;
    }

    const upperFilter = filterText.toUpperCase();
    const visibleRows = clonableFieldss
      .filter((field) =>
        (field.valueDescription || "").toUpperCase().includes(upperFilter)
      )
      .map((field) => field.dataClonable?.clonableRow)
      .filter((row): row is number => row !== undefined);

    const nextRows = Array.from(new Set(visibleRows));

    setFielteredRows((previous: number[] | undefined) => {
      const unchanged =
        previous !== undefined &&
        previous.length === nextRows.length &&
        previous.every((row, index) => row === nextRows[index]);

      return unchanged ? previous : nextRows;
    });
  }, [filterText, clonableFieldss, setFielteredRows]);

  if (!clonableFieldsContext) return errorComponent;

  return (
    <StyledBox {...props} className={["groupfield-filter", props.className].filter(Boolean).join(" ")}>
      <input
        type        = "text"
        placeholder = "Filtrar..."
        value       = {filterText}
        onChange    = {(event) => setFilterText(event.target.value)}
      />
    </StyledBox>
  );
};

export const FilterClones = ClonableFieldsToolFilter;

const StyledBox = styled.div`
  input {
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 4px;
  }
`;

const errorComponent = (
  <ComponentRenderingError
    messages={[
      "Componente renderizado fora do contexto esperado.",
      "Este componente precisa estar dentro de um contexto de grupo de campos (clonableFields.Storage).",
    ]}
    componentName="field.LeftRoot"
  />
);