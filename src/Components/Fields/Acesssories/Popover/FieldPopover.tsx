import { styled } from "styled-components";
import { useContext, useState } from "react";
import React from "react";
import { TFieldPopoverRootProps } from "../Config/Acessories_I&T";
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError";
import { FieldContext } from "../../Configs/FieldContext";


export const FieldPopover: React.FC<TFieldPopoverRootProps> = ({ children, icon, popoverWidth = '100px', ...props }) => {

    const context = useContext(FieldContext);
        
    const [showPopover, setShowPopover] = useState(false);
    
    if (!context) return errorComponent
    
    const shouldRender = React.Children.count(children) > 0 
    if (!shouldRender) return null;

    return (
        
        <StyledBox
                className       =   "field-popover-root"
                onMouseEnter    =   {() => setShowPopover(true)}
                onMouseLeave    =   {() => setShowPopover(false)}
                {...props}>

                {icon}

                {showPopover && (
                    <Popover style={{width:popoverWidth}}>
                        {children}
                    </Popover>
                )}

        </StyledBox>

    );

};

export const FieldPopoverRoot = FieldPopover;
    
//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------

const StyledBox = styled.div`
    display         : flex;
    opacity         : 1;
    height          : 20px;
    max-width       : 60px;
    justify-content : end;
    font-size       : 0.8rem;
    position        : relative;
    cursor          : pointer;

    .faicon-box:hover {
        scale: 1.4;
    }

    .faicon-box {
        cursor: pointer;
    }
`;

const Popover = styled.div`
    position        : absolute;
    bottom          : 100%;                
    left            : 50%;                 
    transform       : translateX(-50%);   
    background      : white;
    box-shadow      : 0 2px 8px rgba(0, 0, 0, 0.15);
    border-radius   : 4px;
    padding         : 8px;
    z-index         : 10;
    margin-bottom   : 6px;                 
    display         : flex;
    flex-wrap       : wrap;
    justify-content : center;  
    height          : auto;
    max-width       : 250px;
    
    // Criando a seta
    &::after {
        content         : "";
        position        : absolute;
        bottom          : -6px;               
        left            : 50%;               
        transform       : translateX(-50%);  
        border-left     : 6px solid transparent;  
        border-right    : 6px solid transparent;
        border-top      : 6px solid white;       
    }

`;

 //--------------------------------------------------------------------------------
 //                                      COMPONENTE DE ERRO
 //--------------------------------------------------------------------------------
 const errorComponent = <ComponentRenderingError 
                             messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                     "Este componente precisa estar dentro de um contexto de campo (Input, Select, Textarea, etc..) "]}
                             componentName  =   "field.PopoverRoot"  />