import styled from "styled-components";
import { form, input } from "../../../src";
import { StylesColumn } from "../styles/StylesColumn"

const handleAddressList = async (term: string): Promise<string[]> => {
  const params = new URLSearchParams({ name_like: term.trim() });
  const response = await fetch(`http://localhost:3001/leisure_activities?${params}`);
  if (!response.ok) {
    throw new Error(`Falha ao carregar atividades: ${response.status} ${response.statusText}`);
  }

  const activities: unknown = await response.json();
  if (!Array.isArray(activities)) {
    throw new Error('A resposta da API de atividades não contém uma lista.');
  }

  return activities.map((activity: unknown) => {
    if (
      typeof activity !== 'object'
      || activity === null
      || !('name' in activity)
      || typeof activity.name !== 'string'
    ) {
      throw new Error('A resposta da API de atividades contém um item inválido.');
    }

    return activity.name;
  });
}


export default function Inputs() {
  
  return (

    <form.Core
            id        = {'form-inputs'}
            className = "card card-body p-30">

      <FormStyles className="row">

        <StylesColumn  className="col-md-6 column column A">
            <span className="column-span">A</span>
            <input.Storage style={{position: 'relative'}}>
              <input.Box>
                <input.tool.Clean/>
              </input.Box>
              <input.Core
                id          = "fullname"
                label       = {'Nome completo'}/>
            </input.Storage>
        </StylesColumn>

        <StylesColumn  className="col-md-6 column column B">
            <span className="column-span">B</span>
            <input.Storage style={{position: 'relative'}}>
              <input.Box style={{position: 'absolute', display:'flex', justifyContent:'end'}}>
                <input.tool.Clean/>
              </input.Box>
              <input.Core
                id                = "activities-input"
                label             = {"Duas atividades que gosta de fazer..."}
                suggestionsConfig = {{  minSearchLength: 2, 
                                        loadFn: handleAddressList }}>
                <input.core.Dropdown >
                  <input.core.dropdown.List />
                </input.core.Dropdown>
              </input.Core>
            </input.Storage>
        </StylesColumn>
      
      </FormStyles>

    </form.Core>

  );

}

const FormStyles = styled.div`

  .field-storage {

    &.focused  {
      .display-box {
          border-color    :   #7f38adf8;
          outline         :   0;
          box-shadow      :   0 0 0 0.25rem #7e38ad4d;
      }            
    }

    .field-box {
      color     :  #7f38adf8 !important;
      position  :   absolute;
      top       :   36px;
      right     :   20px; 
      width     :   20px;
    }
      
    label {
      padding-left: 24px;  
    }

    .display-box {
      height        : 46px;
      border-radius : 23px;

      input {
        padding-left: 15px;
      }
    }
  
  }

`