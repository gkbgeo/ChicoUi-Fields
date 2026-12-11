import styled from "styled-components";
import { form, search, type TSearchResults } from "../../../src";

const PEOPLE = ["Ana Costa", "Bruno Lima", "Carla Souza", "Diego Alves"];
const PROJECTS = ["Atlas", "Aurora", "Horizonte", "Orion"];

const searchPeople = async (term: string): Promise<TSearchResults[]> =>
  PEOPLE
    .filter((name) => name.toLowerCase().includes(term.trim().toLowerCase()))
    .map((name) => ({ group: "Pessoas", description: name }));

const searchProjects = async (term: string): Promise<TSearchResults[]> =>
  PROJECTS
    .filter((name) => name.toLowerCase().includes(term.trim().toLowerCase()))
    .map((name) => ({ group: "Projetos", description: name }));

const SEARCH_FILTERS = [
  { label: "Pessoas", checked: true, loadFn: searchPeople },
  { label: "Projetos", checked: true, loadFn: searchProjects },
];

export default function ToolsExampleF() {
  return (
    <ExampleStyles>
      <form.Core
        id="form-tools-example-f"
        style={{ width: "100%", margin: 0, padding: 0, border: 0, background: "transparent", boxShadow: "none" }}
      >
        <search.Storage
          className="tools-example-search-storage"
          style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}
        >
          <search.tool.LoaderDecor />
          <search.Core
            id="field-tools-example-search"
            label="Pesquisar pessoas ou projetos"
            placeholder="Digite para buscar..."
            searchConfig={{ minSearchLength: 2, filters: SEARCH_FILTERS }}
          >
            <search.core.Dropdown>
              <search.core.dropdown.Results />
            </search.core.Dropdown>
          </search.Core>
          <search.tool.Filter
            label="Filtrar"
            searchConfig={{ filters: SEARCH_FILTERS }}
          />
        </search.Storage>
      </form.Core>
    </ExampleStyles>
  );
}

const ExampleStyles = styled.div`
  .tools-example-search-storage .search-core-container {
    flex: 1;
    min-width: 0;
  }
`;
