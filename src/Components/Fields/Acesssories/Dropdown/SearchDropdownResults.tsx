/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import 'bootstrap/dist/css/bootstrap.css';
import styled from 'styled-components';
import { faCircleXmark } from '@fortawesome/free-solid-svg-icons';
import { Accordion } from 'react-bootstrap';
import { FC, memo, ReactNode, useContext, useMemo } from 'react';
import { FaIcon } from '../../../Utils/Icons/FaIcon';
import { ComponentRenderingError } from '../../../RenderingError/ComponentRenderingError';
import { DropdownContext } from './Configs/DropdownContext';
import { FieldContext } from '../../Configs/FieldContext';

export const SearchDropdownResults: FC<React.HTMLAttributes<HTMLDivElement>> = ({ ...props }) => {

    const drpDwnContext                 =   useContext(DropdownContext)
    const { fieldStore, 
            updateFieldInternally }     = useContext(FieldContext);
    const state                         = fieldStore
    const results                       = state?.searchConfig.results ?? []
    const term                          = state?.value || ''
    
    const groupedResults    = useMemo(() => {
        return results.reduce((acc: { [x: string]: any[]; }, currentItem: { group: string; description: ReactNode; }) => {
            const clonableName = currentItem.group || 'Geral';
            if (!acc[clonableName]) {
                acc[clonableName] = [];
            }
            acc[clonableName].push(currentItem.description);
            return acc;
        }, {} as Record<string, ReactNode[]>);
    }, [results]);

    const groupEntries                  = Object.entries(groupedResults) as [string, ReactNode[]][]
    const allKeys                       = groupEntries.map((_, i) => `${i}`);
    const handleClickCloseResults       = () => updateFieldInternally(state.id, {searchConfig: {
                                                                                            ...state?.searchConfig, 
                                                                                            results: []}
                                                                                    , isDropdownOpen: false}, 'search');
    const allResultsNumb                = results.length;
    const shouldRender = term.length > 0 && !state?.loading

    if (!drpDwnContext && state.field !== 'search') return errorComponent
    if (!shouldRender) return null
    
    return (

        <StyledBox 
            id          =   'search-results-container' 
            {...props}
            className   =   {['search-results-container', props.className].filter(Boolean).join(' ')}>

            {allResultsNumb > 0 
            
            ? <Accordion defaultActiveKey={allKeys} alwaysOpen>

                <SearchResultsTitle className='title-results'>
                    <div>
                        Resultado da busca em {groupEntries.length} Categoria(s): {allResultsNumb}
                    </div>
                    <div className='button-close-results'>
                        <FaIcon icon={faCircleXmark} onClick={handleClickCloseResults}/>
                    </div>
                </SearchResultsTitle>

                {groupEntries.map(([clonableName, description], i) => (
                    <Accordion.Item eventKey={`${i}`} style={{ padding: '2px' }} key={i}>
                        <Accordion.Header>
                            <div className='accordion-header-box'>
                                <div className='header-box-group'>
                                    <strong>{clonableName}</strong>
                                </div>
                                <div className='header-box-results'>
                                    {description.length} {description.length === 1 ? 'resultado' : 'resultados'}
                                </div>
                            </div>
                        </Accordion.Header>
                        <Accordion.Body>
                            {description.map((node: ReactNode, index: number) => (
                                <div key={`${index}`}>
                                    {node}
                                </div>
                            ))}
                        </Accordion.Body>
                    </Accordion.Item>
                ))}

            </Accordion>
             
            :
            
            <SearchResultsTitle className='title-results'>
                <div>
                    Nenhum resultado encontrado
                </div>
                <div className='button-close-results'>
                    <FaIcon icon={faCircleXmark} onClick={handleClickCloseResults}/>
                </div>
            </SearchResultsTitle>

            }

        </StyledBox>

    );

};


export const SearchResults = memo(SearchDropdownResults) 


//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const SearchResultsTitle = styled.div`
    display         :   flex                ;
    padding         :   10px                ;
    background      :   #007bff           ;
    justify-content :   space-between       ;
    border-radius   :   4px 4px 0 0         ;
    font-weight     :   bold                ;
    color           :   white               ;

    .number-results{
        width       :   90%                 ;
        height      :   auto                ;
    }

    .button-close-results{
        color            :   white           ;
        height           :   25px            ;
        width            :   20px            ;
        text-align       :   end             ;
        font-size        :   1rem            ;

        .faicon-box {
            padding     :   0               ;
        }

        :hover{
            color   :   #2e6599           ;
            cursor  :   pointer             ;
        }  
}`

const StyledBox = styled.div`
    width           : 100%                      ;
    border-radius   : 6px                       ;
    margin-right    : 1px                       ;
    font-size       : .9rem                     ;
    padding-bottom  : 4px                       ;

    h2 {
        width: 100%;
    }

    .accordion{

        --bs-accordion-border-color: none;

        .accordion-button {
            padding         : 3px;
        }
    
        .accordion-button::after {
            padding         : 3px;
            margin-right    : 10px;
        }
    
        .accordion-item {
            padding         : 0px;

            .accordion-header{
                .accordion-header-box {
                    width   : 90%;
                    display : flex;

                    .header-box-group {
                        width   : 50%;
                        padding : 5px;
                    }

                    .header-box-results {
                        font-size   : 0.8rem; 
                        padding     : 5px; 
                        width       : 50%; 
                        text-align  : end;
                    }
                }
            }
    
            .accordion-body{
                padding     : 3px;
        
                div {
                    width           : 98%;
                    border-radius   : 4px;
                    margin          : 4px;
                    padding         : 3px;

                    &:hover {
                        background      : #e5e5e5;
                        border-radius   : 4px;
                        padding         : 3px;
                    }
                }

                div a{
                    display             :   block           ;
                    width               :   100%            ;  
                    text-decoration     :   none            ; 
                    color               :   #121213bf     ;
                    padding             :   3px             ; 
                }
            }
        }
    }    
`;       


//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente deve ser usado dentro do Dropdown de um campo Search."]}
                            componentName  =   "select.Dropdown.Results"  />

