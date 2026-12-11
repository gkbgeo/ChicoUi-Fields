/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-expressions */
import { faCopy } from '@fortawesome/free-solid-svg-icons';
import styled from "styled-components";
import { FaIcon } from '../../../Utils/Icons/FaIcon';
import { FC, useContext, useState } from 'react';
import { handleClickFieldCopy } from './Functions/Functions';
import { TFieldToolCopyProps } from './Configs/FieldTools_I&T';
import { ComponentRenderingError } from '../../../RenderingError/ComponentRenderingError';
import { FieldContext } from '../../Configs/FieldContext';


export const FieldToolCopy: FC<TFieldToolCopyProps> = ({
  onClick, 
  children,
  ...props
}) => {

  const [copiedTitle, setCopiedTitle] = useState<string | null>(null);

  const context               = useContext(FieldContext);
  const { fieldStore}         = useContext(FieldContext);;
  const state                 = fieldStore

  if (!state) return null

  if (!context) return errorComponent;
  
  const valueDesc       = fieldStore?.valueDescription || '';
  const shouldRender    = valueDesc.length > 0;
  
  if (!shouldRender) return null;
  
  const handleClick = () => {
    try {
        const result = onClick 
          ? onClick(valueDesc)
          : handleClickFieldCopy(valueDesc);

        if (result) setCopiedTitle(result);
    } catch (error) {
        console.error("Erro ao copiar:", error);
    }
    };

  const displayTitle = copiedTitle ?? "Copiar";

  return (

    <StyledBox className="field-tool-copy field-tool" onClick={handleClick} {...props}>

      {children ?? <FaIcon icon={faCopy} titleBody={displayTitle} />}

    </StyledBox>

  );
};

export const Copy = FieldToolCopy


//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const StyledBox = styled.div`
    .faicon-box{
        cursor      :   pointer     ;
    }
`;

//--------------------------------------------------------------------------------
//                                      COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages        =   {[  "Componente renderizado fora do contexto esperado.", 
                                                    "Este componente precisa estar dentro de um contexto de campo (Input, Select, Textarea, etc..)."]}
                            componentName  =   "field.tool.Copy"  />
