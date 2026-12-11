import { FC } from 'react';
import styled from 'styled-components';
import { faBug } from '@fortawesome/free-solid-svg-icons';
import { FaIcon } from '../Utils/Icons/FaIcon';



type TComponentRenderingErrorProps = {
    messages            : string[];
    componentName       : string;
}


export const ComponentRenderingError:FC<TComponentRenderingErrorProps> = ({messages, componentName}) => {

    const useMessage = (messages as string[]).filter(item => item !== "");
    
    return (

        <Container className='error-component-container'>

            <div className='error-component-title'>
                <div><FaIcon icon={faBug} /></div>
                <h6>Erro na renderização do componente</h6>
            </div>
            
            <div className='error-component-content'>
                <div>O componente <strong>{componentName}</strong>  possui os seguintes problemas em sua inicialização:</div>
                <hr></hr>
                <div>   
                    {useMessage.map((part, index) => (
                        <p key={index}> 🏼 {part.trim()}</p>
                    ))}
                </div>
            </div>

        </Container>

  );
  
};



//--------------------------------------------------------------------------------
//                                      ESTILOS
//--------------------------------------------------------------------------------
const Container = styled.div`
    border          :   2px solid tomato       ;
    border-radius   :   10px                ;
    background      :   white               ;
    width           :   100%                ;

    .error-component-title {
        display             :   flex          ;
        background          :   tomato        ;
        border-radius       :   6px 6px 0 0   ;
        color               :   white         ;

        div {
            width : 10%;
            div {
                width : auto;
            }
        }
        h6 {
            padding : 3px;
            margin  : 3px
        }

    }

    .error-component-content {
        padding     : 5px  ; 

        hr,p  {
            margin : 2px
        }


    }
`;


