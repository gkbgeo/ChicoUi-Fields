/* eslint-disable @typescript-eslint/no-unused-expressions */
import { useEffect, useRef, useContext, useState, FC, useCallback, memo } from "react";
import styled from "styled-components";
import DropdownContext from "react-bootstrap/esm/DropdownContext";
import { useDebounceCallback } from "../../Functions/SelectFunctions";
import { TOption, TSelectFieldInnerProps } from "../../GlobalStates/FormField_I&T";
import { FieldContext } from "../../Configs/FieldContext";
import { TSelectDropdownOptionSearchProps } from "./Configs/Dropdown_I&T";

export const SelectDropdownOptionSearch: FC<TSelectDropdownOptionSearchProps> = ({
  placeholder,
  searchOptionsBy,
  ...props
}) => {

  const inputRef              = useRef<HTMLInputElement>(null);
  const [ loading, 
          setLoading]         = useState(false);
  
  //Contexto e estado do campo e do dropdown
  const context               = useContext(FieldContext);
  const dropdownRootContext   = useContext(DropdownContext);
  const state                 = context?.fieldStore as TSelectFieldInnerProps | undefined;
  const updateFieldInternally = context?.updateFieldInternally;
  const optionsConfig         = state?.optionsConfig;
  const id                    = state?.id || '';
  const isDropdownOpen        = Boolean(state?.isDropdownOpen);
  const searchTerm            = optionsConfig?.searchTerm || '';
  
  const [ selectedSearchBy, 
          setSelectedSearchBy] = useState<string[]>(
    Array.isArray(optionsConfig?.searchBy) ? optionsConfig.searchBy : []
  );

  // Ref para acessar as funções e configs mais atualizadas dentro de callbacks
  const optionsConfigRef      = useRef(optionsConfig);

  useEffect(() => {optionsConfigRef.current = optionsConfig;}, [optionsConfig]);

  // ---------------------------------------------------------------------------
  // 1. Função de Busca Assíncrona / Local
  // ---------------------------------------------------------------------------
  const executeSearch = useCallback(
    async (text: string) => {
      const currentConfig = optionsConfigRef.current;
      if (!id || !updateFieldInternally || !currentConfig) return;

      const loadFn = currentConfig.loadFn;
      let formattedOptions: TOption[] = [];

      if (loadFn) {
        if (text.trim().length >= 3) {
          try {
            formattedOptions    = await loadFn({fieldId: id, optionsConfig: currentConfig });
          } catch (error) {
            console.error('Erro ao buscar opções via filtro:', error);
          }
        }
      } else {
        const useText = text.trim().toUpperCase()
        formattedOptions  = currentConfig.options?.filter(option => 
          option.bySearch?.toUpperCase().includes(useText) || 
          option.description?.toUpperCase().includes(useText)) || []
      }

      // Garante que o term não seja substituído por um valor antigo
      updateFieldInternally(id,{ optionsConfig: {...currentConfig, searchTerm: text, filtereds: text.trim().length >= 3 ? formattedOptions : undefined}},'select');
      setLoading(false);
    },
    [id, updateFieldInternally]
  );

  // Debounce controlado
  const { debouncedFn: debouncedFetchResults, cancel: cancelDebounce } = useDebounceCallback(executeSearch,400);

  // ---------------------------------------------------------------------------
  // 2. Manipulação do Input
  // ---------------------------------------------------------------------------
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    const currentConfig = optionsConfigRef.current;

    if (!id || !updateFieldInternally || !currentConfig) return;

    // Garante que o searchBy atual seja preservado
    const currentSearchBy = currentConfig.searchBy || selectedSearchBy;

    if (text.trim().length === 0) {
      cancelDebounce();
      setLoading(false);
      updateFieldInternally(
        id,
        {
          messages: [],
          optionsConfig: {
            ...currentConfig,
            filtereds   : undefined,
            searchTerm  : '',
            searchBy    : currentSearchBy,
          },
        },
        'select'
      );
    } 
    else if (text.trim().length >= 3) {
      setLoading(true);

      updateFieldInternally(
        id,
        {
          optionsConfig: {
            ...currentConfig,
            searchBy    : currentSearchBy,
            searchTerm  : text,  
          },
        },
        'select'
      );

      debouncedFetchResults(text);
    } 
    else {
      cancelDebounce();
      setLoading(false);
      updateFieldInternally(
        id,
        {
          optionsConfig: {
            ...currentConfig,
            filtereds   : undefined,
            searchTerm  : text,  
            searchBy    : currentSearchBy, 
          },
        },
        'select'
      );
    }
  };

  // ---------------------------------------------------------------------------
  // 3. Efeitos de Foco e Limpeza ao Fechar Dropdown
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (isDropdownOpen) {
      const timeoutId = setTimeout(() => {
        inputRef.current?.focus();
      }, 10);
      return () => clearTimeout(timeoutId);
    } else if (id && updateFieldInternally) {
      const currentConfig = optionsConfigRef.current;
      if (currentConfig && (currentConfig.searchBy || currentConfig.filtereds)) {
        cancelDebounce();
        setLoading(false);
        updateFieldInternally(id,{optionsConfig: {...currentConfig, searchBy: '', filtereds: undefined}},'select');
      }
    }
  }, [isDropdownOpen, id, updateFieldInternally, cancelDebounce]);

  // Cancelamento do debounce na desmontagem do componente
  useEffect(() => {
    return () => {
      cancelDebounce();
    };
  }, [cancelDebounce]);

  if (!dropdownRootContext || !context || !state) {
    return null;
  }
  // ---------------------------------------------------------------------------
  // Manipulador do Checkbox
  // ---------------------------------------------------------------------------
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    const currentConfig = optionsConfigRef.current;

    if (!id || !updateFieldInternally || !currentConfig) return;

    // 1. Calcula o novo array diretamente fora de setStates ou renders
    const currentList = Array.isArray(selectedSearchBy) ? selectedSearchBy : [];
    
    const updatedSearchBy = checked
      ? String(value) === 'all'
        ? ['all']
        : Array.from(new Set([...currentList.filter((item) => item !== 'all'), String(value)]))
      : currentList.filter((item) => String(item) !== String(value));

    // 2. Atualiza o estado local para dar feedback visual IMEDIATO ao checkbox
    setSelectedSearchBy(updatedSearchBy);

    // 3. Atualiza a Store (SelectRoot) de forma limpa fora do render
    updateFieldInternally(
      id,
      {
        optionsConfig: {
          ...currentConfig,
          searchBy    : updatedSearchBy,
          term : undefined
        },
      },
      'select'
    );

  };

  if (!dropdownRootContext || !context || !state) {
    return null;
  }


  return (
    <StyledBox {...props} className={['dropdown-filter', props.className].filter(Boolean).join(' ')} data-select-dropdown="true">

      <div className="select-search-container">
        <Input
          className   = "select-filter-input"
          type        = "search"
          onClick     = {() => {inputRef.current?.focus();}}
          placeholder = {placeholder}
          value       = {searchTerm}
          onChange    = {handleChange}
          tabIndex    = {-1}
          ref         = {inputRef}/>

        {loading && (
          <SpinnerBox className="spinner-box">
            <div className="spinner-border text-primary spinner-border-sm" role="status">
              <span className="visually-hidden">Carregando...</span>
            </div>
          </SpinnerBox>
        )}
      </div>

      {/* Container dos Checkboxes */}
      {searchOptionsBy && <div className="checkbox-options-container">
        <span>Pesquisar com base em:</span>
        {searchOptionsBy?.map((item) => {
          // Verifica se o valor do item está presente no array do estado local
          const isChecked = selectedSearchBy.some(
            (val) => String(val) === String(item.value)
          );

          return (
            
            <label key={item.value} className="checkbox-label">
            
              <input
                type      = "checkbox"
                value     = {item.value}
                checked   = {isChecked}
                onChange  = {handleCheckboxChange}/>

              <span>{item.label}</span>
            
            </label>
          );

        })}

      </div>}

      <hr style={{margin: '2px'}}></hr>

    </StyledBox>

  );

}

export const SelectSearch = memo(SelectDropdownOptionSearch)

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.div`
  padding       : 0 3px 0 3px;
  margin        : 3px 0 3px 0;
  text-align    : center;
  min-width     : 90%;
  display       : flex;  
  flex-direction: column; 
  gap           : 8px;      

  .select-search-container {
    display     : flex;
    align-items : center;
    width       : 100%;
  }

  .checkbox-options-container {
    display     : flex;   
    flex-wrap   : wrap;   
    gap         : 12px;   
    align-items : center;
  }

  .checkbox-label {
    display     : flex;
    align-items : center;
    gap         : 4px;    
    cursor      : pointer;
    font-size   : 0.875rem;
  }
`;

const SpinnerBox = styled.div`
  margin : 3px 0 0 7px;
`;

const Input = styled.input`
  width         : 100%;
  border-radius : 3px;
  border        : 1px solid rgba(129, 129, 129, 0.257);
  height        : 30px;
  font-size     : 1rem;
  padding       : 0 6px 0 6px;
  outline       : 2px solid rgba(0, 123, 255, 0.197);
  border        : 1px solid rgba(0, 123, 255, 0.197);
  box-shadow    : 0 0 4px rgba(122, 144, 168, 0.5);
  transition    : outline 0.15s ease-in-out;
`;