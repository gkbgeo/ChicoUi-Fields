/* eslint-disable no-useless-assignment */
import { useContext, useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { useFormFieldStore } from "../Fields/GlobalStates/FormFieldStore";
import { FormContext } from "../Forms/Configs/FormContext";
import { ComponentRenderingError } from "../RenderingError/ComponentRenderingError";
import { ClonableFieldsProps } from "./Configs/ClonableFields_I&T";
import { ClonableFieldsContext } from "./Configs/ClonableFieldsContext";

const EMPTY_DEFAULT_GROUPS: never[] = [];

export const ClonableFieldsStorage = ({
  clonableName,
  defaultGroups = EMPTY_DEFAULT_GROUPS,
  children,
  maxGroups,
  minGroups = 1,
  ...divProps
}: ClonableFieldsProps) => {

  const [rows, setRows]       =   useState<number[]>([]);
  const removeClonableFields  =   useFormFieldStore(state => state.removeClonableFields);
  //const formFields          =   useFormFieldStore(state => state.formFields)
  const nextRowId             =   useRef(0);
  const {formId}              =   useContext(FormContext)
  const [ filteredRows, 
          setFielteredRows]   =   useState<number[] | undefined>(undefined)

  useEffect(() => {
    let indices: number[] = [];

    if (defaultGroups.length > 0) {
      indices = defaultGroups.map((_, idx) => {
        nextRowId.current = Math.max(nextRowId.current, idx + 1);
        return idx;
      });
    } else {
      indices = [0];
      nextRowId.current = Math.max(nextRowId.current, 1);
    }

    // Ajuste: garante que o minGroups seja respeitado se defaultGroups for menor
    while (indices.length < minGroups) {
      indices.push(nextRowId.current);
      nextRowId.current += 1;
    }

    setRows((previous) =>
      previous.length === indices.length &&
      previous.every((row, index) => row === indices[index])
        ? previous
        : indices
    );
  }, [defaultGroups, minGroups]);

 if (!formId) {
  return errorComponent
 }

  const handleAddGroup = () => {
    if (maxGroups && rows.length >= maxGroups) return;
    setRows(prev => [...prev, nextRowId.current]);
    nextRowId.current += 1;
  };

  const handleRemoveGroup = (clonableRow: number) => {
    removeClonableFields(clonableName, clonableRow);
    setRows(prev => prev.filter(r => r !== clonableRow));
  };


  return (
    
    <StyledBox {...divProps} className="group-field-container">

      <ClonableFieldsContext.Provider 
        value={{   handleAddGroup, 
                   handleRemoveGroup, 
                   setFielteredRows, 
                   defaultGroups,
                   clonableName,
                   rows, 
                   formId,
                   filteredRows,
                   minGroups,
                   maxGroups
                   }}>
                
        {children}

      </ClonableFieldsContext.Provider>

    </StyledBox>
  );
};

export const ClonableStorage = ClonableFieldsStorage;

// -------------------------------------------
// Styled Components
// -------------------------------------------
const StyledBox = styled.div`
  width: 100%;

  .group-row {
    display       : flex;          
    align-items   : center;
    margin-bottom : 8px;
    width         : 100%;           
    box-sizing    : border-box; 
    gap           : 8px;               
  }

  .group-row > * {
    flex          : 1;
  }

  .remove-group {
    flex          : 0 0 auto;         
    border        : none;
    color         : tomato;
    background    : transparent;
    cursor        : pointer;
  }

  .add-group {
    border        : none;
    color         : white;
    background    : #89c2d9;
    cursor        : pointer;
    margin-top    : 8px;
    padding       : 4px 8px;
  }

  .expanded {
    display       : flex;
    flex-direction: column; 
    gap           : 8px;
    width         : 100%;
  }

  .collapsed {
    display       : none;
  }
`;

//--------------------------------------------------------------------------------
//                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente deve ser usado dentro de um formulário."]}
                            componentName  =   "clonableFields.Storage"  />