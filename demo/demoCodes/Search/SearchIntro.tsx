import styled from "styled-components";
import { form, search, type TSearchResults } from "../../../src";
import { StylesColumn } from "../styles/StylesColumn";

type Country = { id: string; name: string; code: string; continent: string };
type Activity = { id: string; name: string; code: string; category: string };
type User = { id: string; firstName: string; lastName: string; age: string; gender: string };

const apiUrl = "http://localhost:3001";

async function fetchRows<T>(table: string, term: string): Promise<T[]> {
  const params = new URLSearchParams({ q: term.trim() });
  const response = await fetch(`${apiUrl}/${table}?${params}`);
  if (!response.ok) throw new Error(`Falha ao buscar dados em ${table}: ${response.status}`);

  const rows: unknown = await response.json();
  if (!Array.isArray(rows)) throw new Error(`A resposta de ${table} não contém uma lista.`);
  return rows as T[];
}

async function searchCountries(term: string): Promise<TSearchResults[]> {
  const rows = await fetchRows<Country>("countries", term);
  return rows.map((item) => ({
    group: "Países",
    description: <a href={`#pais-${item.code}`}>{item.name} - {item.continent}</a>,
  }));
}

async function searchActivities(term: string): Promise<TSearchResults[]> {
  const rows = await fetchRows<Activity>("leisure_activities", term);
  return rows.map((item) => ({
    group: "Atividades",
    description: <a href={`#atividade-${item.code}`}>{item.name} - {item.category}</a>,
  }));
}

async function searchUsers(term: string): Promise<TSearchResults[]> {
  const rows = await fetchRows<User>("users", term);
  return rows.map((item) => ({
    group: "Usuários",
    description: <a href={`#usuario-${item.id}`}>{item.firstName} {item.lastName}</a>,
  }));
}

export default function SearchIntro() {
  return (
    <form.Core id="form-search-intro" className="card card-body p-30">
      <FormStyles className="row">
        <StylesColumn className="col-md-6 column column A">
          <span className="column-span">A</span>
          <search.Storage style={{ position: "relative" }}>
            <search.Box style={{ position: "absolute", right: "12px", top: "36px", width: "30px", zIndex: 2 }}>
              <search.tool.LoaderDecor />
            </search.Box>
            <search.Core
              id="database-search"
              label="Buscar no banco de dados"
              placeholder="País, atividade ou usuário..."
              searchConfig={{
                minSearchLength: 2,
                filters: [
                  { loadFn: searchCountries },
                  { loadFn: searchActivities },
                  { loadFn: searchUsers },
                ],
              }}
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
  justify-content: center;

  .field-storage.focused .display-box {
    border-color  : #86b7fe;
    outline       : 0;
    box-shadow    : 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
  }

  .field-tool {
    padding: 1px;
    .glass-icon {
      color         :   #4980d1;   
    }
  }

  .field-tool-loader-decor {
    height        : 100%;
    color         : #4980d1 !important;
    width         : 50px;
  }


  .display-box {
    height        : 46px;
    border        : 1px solid #a1afc4;
    border-radius : 2px;

    input {
      padding-left: 16px;
      padding-right: 48px;
    }
  }
`;
