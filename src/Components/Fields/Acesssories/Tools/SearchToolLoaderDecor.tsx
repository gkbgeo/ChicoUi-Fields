import { FC, useContext } from "react";
import { FaIcon } from "../../../Utils/Icons/FaIcon";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import styled from "styled-components";
import { Spinner } from "react-bootstrap";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { TSearchToolLoadIconProps } from "./Configs/FieldTools_I&T";
import { FieldContext } from "../../Configs/FieldContext";

export const SearchToolLoaderDecor: FC<TSearchToolLoadIconProps> = ({animation, ...props}) => {

    const fieldGlobalContext    =   useContext(FieldContext);
    const {fieldStore}          =   fieldGlobalContext
    const field                 =   fieldStore?.field

    if (field && field !== 'search') return errorComponent
    
    return (

        <StyledBox className="field-tool-loader-decor field-tool"  {...props}>
    
            {fieldStore?.searchConfig?.loading 
    
                ? <Spinner animation={animation || "border"}  className="spinner-icon"/> 
    
                : <FaIcon   icon        =   {faMagnifyingGlass}
                            className   =   'glass-icon'
                            titleBody   =   {"Este campo permite realizar buscas no banco de dados!"}/>}
    
        </StyledBox>

    );
    
};

export const LoaderDecor = SearchToolLoaderDecor

//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.div`
    display         :   flex;
    justify-content :   center;
    align-items     :   center;
    padding         :   5px;
    color           :   black; 
    .spinner-icon, .glass-icon {
        cursor          :   default;
        width           :   20px;
        height          :   20px;
       
    }
`;       

//--------------------------------------------------------------------------------
//                               COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = (
    <ComponentRenderingError 
        messages={[
            "Componente renderizado fora do contexto esperado.", 
            "Este componente precisa estar dentro de um contexto de campo Search."
        ]}
        componentName="search.tool.LoadIcon"  
    />
);