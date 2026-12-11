import styled from "styled-components";
import { form, search, type TSearchResults } from "../../../src";
import { StylesColumn } from "../styles/StylesColumn";

type Country = { id: string; name: string; continent: string };
type Activity = { id: string; name: string; category: string };
type User = { id: string; firstName: string; lastName: string };

async function fetchRows<T>(table: string, term: string): Promise<T[]> {
  const response = await fetch(`http://localhost:3001/${table}?q=${encodeURIComponent(term.trim())}`);
  if (!response.ok) throw new Error(`Falha ao buscar dados em ${table}: ${response.status}`);
  const rows: unknown = await response.json();
  if (!Array.isArray(rows)) throw new Error(`A resposta de ${table} não contém uma lista.`);
  return rows as T[];
}

const countriesLoad = async (term: string): Promise<TSearchResults[]> =>
  (await fetchRows<Country>("countries", term)).map((item) => ({
    group: "Países",
    description: <a href={`#pais-${item.id}`}>{item.name} - {item.continent}</a>,
  }));

const activitiesLoad = async (term: string): Promise<TSearchResults[]> =>
  (await fetchRows<Activity>("leisure_activities", term)).map((item) => ({
    group: "Atividades",
    description: <a href={`#atividade-${item.id}`}>{item.name} - {item.category}</a>,
  }));

const usersLoad = async (term: string): Promise<TSearchResults[]> =>
  (await fetchRows<User>("users", term)).map((item) => ({
    group: "Usuários",
    description: <a href={`#usuario-${item.id}`}>{item.firstName} {item.lastName}</a>,
  }));

export default function SearchFilter() {
  const filters = [
    { label: "Atividades" , checked: true   , loadFn: activitiesLoad },
    { label: "Usuários"   , checked: false  , loadFn: usersLoad },
  ];

  return (
    <form.Core id="form-search-filter" className="card card-body p-30">
      <FormStyles className="row">
        <StylesColumn className="col-md-6 column column B">
          <span className="column-span">B</span>

          <search.Storage style={{display: 'flex'}}>
            <search.tool.LoaderDecor />
            <search.Core
              id          = "filtered-search"
              searchConfig={{minSearchLength: 3, filters: [{ label: "Países"     , checked: true   , loadFn: countriesLoad }]}}
              placeholder = "Busque por países, atividades ou nomes de usuários">
            </search.Core>
              <search.tool.Filter
                label         = "Filtrar"
                searchConfig  = {{ filters }}/>
          </search.Storage>
        </StylesColumn>
      </FormStyles>
    </form.Core>
  );
}

const FormStyles = styled.div`
  justify-content: center;

  .search-field-storage {
    align-items   : flex-start;
    border        : 2px solid #8a66b3;
    border-radius : 5px;
  }

  .field-tool-loader-decor {
    background    :  #8a66b3;
    height        : 100%;
    color         : white !important;
    width         : 50px;
  }

  .display-box {
    height        : 50px;
    border        : none;
  }

  .search-core-container {
    flex: 1;
  }

  .dropdown-filter {
    min-width: 72px;
  }

  .dropdown-filter > button {
    color         : #fff;
    background    :  #8a66b3;
    border-radius : 0 2px 0 0;
    padding       : 0.375rem 0.75rem;
  }
`;
