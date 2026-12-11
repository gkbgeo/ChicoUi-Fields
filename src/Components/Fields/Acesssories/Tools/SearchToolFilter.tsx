/* eslint-disable react-hooks/exhaustive-deps */
import styled from "styled-components";
import { FC, useContext, useEffect, ChangeEvent } from "react";
import { DropdownButton, Form } from "react-bootstrap";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { TSearchToolFilterProps } from "./Configs/FieldTools_I&T";
import { TSearchFieldInnerProps, TSearchFiltersProps } from "../../GlobalStates/FormField_I&T";
import { FieldContext } from "../../Configs/FieldContext";

export const SearchToolFilter: FC<TSearchToolFilterProps> = ({ searchConfig, label, ...props }) => {
    const context = useContext(FieldContext);
    const { fieldStore, updateFieldInternally } = context || {};

    const state = fieldStore as TSearchFieldInnerProps | undefined;
    const searchConfigSt = state?.searchConfig;

    // Sincroniza/Inicializa os filtros no estado global ao montar
    useEffect(() => {
        if (state && state.id) {
            const toolFilters = (searchConfig?.filters ?? []).map((item) => ({
                ...item,
                label: item.label,
                checked: item.checked
            }));
            const coreFilters = searchConfigSt?.filters ?? [];
            const mergedFilters = [...coreFilters];

            toolFilters.forEach((toolFilter) => {
                const existingIndex = mergedFilters.findIndex(
                    (item) => item.label.toUpperCase() === toolFilter.label.toUpperCase()
                );
                if (existingIndex >= 0) {
                    mergedFilters[existingIndex] = {
                        ...mergedFilters[existingIndex],
                        ...toolFilter
                    };
                } else {
                    mergedFilters.push(toolFilter);
                }
            });

            updateFieldInternally(state.id, { 
                searchConfig: {  
                    ...searchConfigSt, 
                    filters: mergedFilters 
                } 
            }, 'search');
        }
    }, [state?.id]);

    if (!state) return null;

    const field = state.field;

    if (!context || field !== 'search') return errorComponent;

    // Fonte única da verdade para os switches baseada diretamente no estado global
    const switches = searchConfigSt?.filters || searchConfig.filters || [];

    const syncSwitchesWithGlobalState = (updatedSwitches: TSearchFiltersProps[]) => {
        if (updateFieldInternally && fieldStore?.id) {
            const currentGlobalFilters = state?.searchConfig?.filters || [];

            const mergedFilters = currentGlobalFilters.map(globalItem => {
                const matchedSwitch = updatedSwitches.find(
                    s => s.label.toUpperCase() === globalItem.label.toUpperCase()
                );
                return matchedSwitch 
                    ? { ...globalItem, checked: matchedSwitch.checked } 
                    : globalItem;
            });

            updatedSwitches.forEach(switchItem => {
                const exists = mergedFilters.some(
                    m => m.label.toUpperCase() === switchItem.label.toUpperCase()
                );
                if (!exists) {
                    mergedFilters.push({
                        label: switchItem.label,
                        checked: switchItem.checked,
                        loadFn: switchItem.loadFn
                    });
                }
            });

            updateFieldInternally(
                fieldStore.id, 
                { 
                    searchConfig: { 
                        ...state?.searchConfig, 
                        filters: mergedFilters 
                    } 
                }, 
                'search'
            );
        }
    };

    const selectAllSwitches = () => {
        const updated = switches.map(switchItem => ({ ...switchItem, checked: true }));
        syncSwitchesWithGlobalState(updated);
    };

    const deselectAllSwitches = () => {
        const updated = switches.map(switchItem => ({ 
            ...switchItem, 
            checked: false
        }));
        syncSwitchesWithGlobalState(updated);
    };

    const handleSwitchChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        const updated = switches.map(item => {
            if (item.label === value) {
                return { ...item, checked: !item.checked };
            }
            return item;
        });
        syncSwitchesWithGlobalState(updated);
    };

    const shouldRender = switches.length > 0 && !fieldStore?.disabled && !fieldStore?.readOnly;

    return (
        <>
            {shouldRender && (
                <StyledBox className='field-filter-tool field-tool' {...props}>
                    <DropdownButton
                        className   =   'dropdown-filter'
                        autoClose   =   "outside"
                        title       =   {label}
                        drop        =   "down-centered">

                        <div className='dropdown-filter-box'>
                            <div style={{ display: 'flex' }}>
                                <button type="button" onClick={selectAllSwitches}>Todos</button>
                                <button type="button" onClick={deselectAllSwitches}>Nenhum</button>
                            </div>

                            <hr />

                            {switches.map((item) => (
                                <Form.Check 
                                    type        =   'switch'
                                    id          =   {`filter-switch-${item.label}`}
                                    onChange    =   {handleSwitchChange}
                                    label       =   {item.label} 
                                    value       =   {item.label} 
                                    checked     =   {item.checked}
                                    key         =   {item.label} />
                            ))}
                        </div> 
                    </DropdownButton>
                </StyledBox>
            )}
        </>
    );
};

export const Filter = SearchToolFilter

//--------------------------------------------------------------------------------
//                         ESTILOS
//--------------------------------------------------------------------------------

const StyledBox = styled.div`
    height      : 100%        ;
    z-index     : 9999999       ;

    .dropdown-filter {
        height              : 100%              ;
        background          : transparent       ;

        button {
            display         : flex              ;
            align-items     : center            ; 
            height          : 100%              ;
            background      : transparent       ;
            border          : none              ; 
        }

        .dropdown-filter-box {
            button {
                padding-top     : 5px                     ;
                width           : 50%                     ;
                height          : 30px                    ;
                background      : transparent           ;
            }

            hr {
                margin          : 3px                     ;
            }
        }

        .dropdown-menu {
            padding: 5px;
        }
    }
`;

//--------------------------------------------------------------------------------
//                        COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = (
    <ComponentRenderingError 
        messages={[
            "Componente renderizado fora do contexto esperado.", 
            "Este componente precisa estar dentro de um contexto de campo Search."
        ]}
        componentName="search.tool.Filter"  
    />
);