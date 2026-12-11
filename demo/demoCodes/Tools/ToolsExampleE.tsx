import styled from "styled-components";
import { form, select, type TLoadFnProps, type TOption } from "../../../src";

type User = {
  id: string;
  firstName: string;
  lastName: string;
  gender: string;
};

const USERS_ENDPOINT = "http://localhost:3001/users";

const fetchUsers = async (params: URLSearchParams): Promise<User[]> => {
  const query = params.toString();
  const response = await fetch(query ? `${USERS_ENDPOINT}?${query}` : USERS_ENDPOINT);
  if (!response.ok) {
    throw new Error(`Falha ao carregar usuários: ${response.status} ${response.statusText}`);
  }

  const users: unknown = await response.json();
  if (!Array.isArray(users)) {
    throw new Error("A resposta da API de usuários não contém uma lista.");
  }

  return users as User[];
};

const formatUsersOptions = (users: User[]): TOption[] =>
  users.map((user) => ({
    value: user.id,
    description: `${user.firstName} ${user.lastName}`,
    group: user.gender === "male" ? "Homens" : "Mulheres",
  }));

const loadOptions = async ({
  initValue,
  optionsConfig,
}: TLoadFnProps): Promise<TOption[]> => {
  if (initValue?.length) {
    const usersById = await Promise.all(
      initValue.map((id) => fetchUsers(new URLSearchParams({ id }))),
    );
    return formatUsersOptions(usersById.flat());
  }

  const params = new URLSearchParams({
    _page: String(optionsConfig.pagination?.page ?? 1),
    _limit: String(optionsConfig.pagination?.pageSize ?? 20),
  });

  return formatUsersOptions(await fetchUsers(params));
};

export default function ToolsExampleE() {
  return (
    <FormStyles>
      <form.Core id="form-tools-example-e">
        <select.Storage style={{ position: "relative", marginTop: 38 }}>
          <select.Box className="tools-example-select-specific-tools">
            <select.tool.Reload />
            <select.tool.OpCount />
            <select.tool.Selecteds />
            <select.tool.SelectAll />
          </select.Box>
          <select.Core
            id          = "field-tools-example-select-specific"
            label       = "Áreas de interesse"
            placeholder = "Selecione áreas"
            value       = {["1", "3"]}
            max         = {50}
            optionsConfig={{
              loadFn: loadOptions,
              pagination: { pageSize: 20 },
            }}>
            <select.core.Dropdown>
              <select.core.dropdown.Search />
              <select.core.dropdown.Options />
            </select.core.Dropdown>
          </select.Core>
        </select.Storage>
      </form.Core>
    </FormStyles>
  );
}

const FormStyles = styled.div`
  .tools-example-select-specific-tools {
    position: absolute;
    top: 3px;
    left: 0;
    z-index: 1;
    width: 100%;
    justify-content: end;
    gap: 0.5rem;
  }

  .display-box {
    border-radius : 5px;
  }

  .field-storage.focused .display-box {
    border-color  : #86b7fe;
    outline       : 0;
    box-shadow    : 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
  }

  .field-tool {
    color: #5b9dff;
  }
`;
