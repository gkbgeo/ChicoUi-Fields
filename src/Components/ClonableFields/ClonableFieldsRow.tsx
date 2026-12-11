/* eslint-disable @typescript-eslint/no-explicit-any */
import { useContext} from "react";
import { FaIcon } from "../Utils/Icons/FaIcon";
import { faXmarkCircle } from "@fortawesome/free-solid-svg-icons";
import styled from "styled-components";

import { ComponentRenderingError } from "../RenderingError/ComponentRenderingError";
import { ClonableFieldsRowProps } from "./Configs/ClonableFields_I&T";
import { ClonableFieldsContext, ClonableFieldsRowContext } from "./Configs/ClonableFieldsContext";


export const ClonableFieldsRow = ({
  children,
}: ClonableFieldsRowProps) => {

  const clonableFieldsContext = useContext(ClonableFieldsContext);

  if (!clonableFieldsContext) return errorComponent;

  const { defaultGroups, clonableName, handleRemoveGroup, minGroups, rows, filteredRows } = clonableFieldsContext;

  // Se filteredRows for undefined ou null, usamos o array principal 'rows'
  const activeRows = (filteredRows !== undefined && filteredRows !== null) ? filteredRows : rows;

  

  return (
    <>
      {activeRows.map((clonableRow: number) => {
        const rowData = defaultGroups[clonableRow] || {};

        return (
          <StyledBox key={`group-row-${clonableName}-${clonableRow}`} className="group-row">

            <ClonableFieldsRowContext.Provider value={{ clonableRow, rowData, clonableName }}>

              {children}

            </ClonableFieldsRowContext.Provider>

            {rows.length > minGroups && (
              <div className="group-row-remove">
                <button 
                  type      = "button" 
                  onClick   = {() => handleRemoveGroup(clonableRow)} 
                  className = "remove-group">
                  <FaIcon icon={faXmarkCircle} titleBody="Remover linha de campos"/>
                </button>
              </div>
            )}
          </StyledBox>
        );
      })}
    </>
  );
};

export const ClonableRow = ClonableFieldsRow


//--------------------------------------------------------------------------------
//                                   ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.div``

//--------------------------------------------------------------------------------
//                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente precisa estar dentro de um contexto de campo ClonableFieldsRow."]}
                            componentName  =   "clonableFields.Row"  />

 


