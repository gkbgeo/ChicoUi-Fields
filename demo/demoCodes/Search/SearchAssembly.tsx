import styled from "styled-components";
import { form, search, type TSearchResults } from "../../../src";
import { StylesColumn } from "../styles/StylesColumn";

async function searchActivities(term: string): Promise<TSearchResults[]> {
  const response = await fetch(`http://localhost:3001/leisure_activities?q=${encodeURIComponent(term.trim())}`);
  if (!response.ok) throw new Error(`Falha ao buscar atividades: ${response.status}`);
  const rows: unknown = await response.json();
  if (!Array.isArray(rows)) throw new Error("A resposta de atividades não contém uma lista.");

  return rows.map((row: unknown) => {
    if (typeof row !== "object" || row === null || !("name" in row) || typeof row.name !== "string") {
      throw new Error("Atividade inválida.");
    }
    return { group: "Atividades", description: row.name };
  });
}

export default function SearchAssembly() {
  return (
    <form.Core id="form-search-assembly" className="card card-body p-30">
      <FormStyles className="row justify-content-center">
        <StylesColumn className="col-md-6 column column B">
          <span className="column-span">B</span>
          <search.Storage>
            <search.Box>
              <search.tool.LoaderDecor />
            </search.Box>
            <search.Core
              id="search-assembly"
              label="Atividades"
              placeholder="Digite para buscar..."
              searchConfig={{ minSearchLength: 2, filters: [{ loadFn: searchActivities }] }}
            >
              <search.core.Dropdown>
                <search.core.dropdown.Results />
              </search.core.Dropdown>
            </search.Core>
          </search.Storage>
        </StylesColumn>
      </FormStyles>
    </form.Core>
  );
}

const FormStyles = styled.div`
  .column-span {
    display: inline-flex;
  }

  .field-box {
    width: 30px;
  }
`;
