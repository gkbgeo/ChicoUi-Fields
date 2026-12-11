import { lazy, Suspense, useState } from "react";
import CompositionsWithNameSpaces from "../demoCodes/Compositions/compositionsWithNameSpaces";
import CompositionsWithDirectInstanciation from "../demoCodes/Compositions/compositionsWithDirectInstanciation";
import CompositionsWithRFC from "../demoCodes/Compositions/compositionsWithRFC";

import styled from "styled-components";
import { StyledDemoSection } from "../demoCodes/styles/StyledDemoSection";
import { StyledCodeViewer } from "../demoCodes/styles/StyledCodeViewer";
import { Itl, Look, Realce, Topic } from "../demoCodes/styles/StyledText";

const CompositionsWithNameSpacesCode          = lazy(() => import("../demoCodes/Compositions/compositionsWithNameSpacesCode"));
const CompositionsWithDirectInstanciationCode = lazy(() => import("../demoCodes/Compositions/compositionsWithDirectInstanciationCode"));
const CompositionsWithRFCCode                 = lazy(() => import("../demoCodes/Compositions/compositionsWithRFCCode"));


export function CompositionsDemo() {
  const [showNameSpaceCode  , setShowNameSpaceCode] = useState(false);
  const [showDirectInstCode , setShowDirectInstCode] = useState(false);

  return (
    <StyledDemoSection>

        <StyledFieldsBasic>

          <div>
            <h3>Flexibilidade ao instanciar</h3>
            <p>
                No ChicoUi, o componente pai de cada campo é sempre o <Realce>Storage</Realce>. Ele distribui as propriedades
                do estado do campo aos acessórios e ferramentas. Dentro dele fica o componente principal,
                o <Realce>Core</Realce>, que representa o próprio campo, como Input ou Select.
            </p>

            <hr></hr>      
            <h5>Namespace</h5>
            <p>Para instanciar o componente com <Itl>dot notation</Itl> devemos acessar os ramos de uma estrutura lógica de árvore através 
            de um objeto javascript. </p>
            <p>Para localizar o componente, podemos usar o alias do campo (<Itl>input, select, etc.</Itl>) para
            especificá-lo e manter a semântica (<Look>A</Look> e <Look>B</Look>), ou acessá-lo de forma mais genérica usando <Itl>field</Itl> (<Look>C</Look>).</p>
            <p>O componente ficará sempre no final do <Itl>namespace</Itl> e sua notação começará sempre com inicial{" "}
            <Realce>maiúscula</Realce>.</p>
            
            <CompositionsWithNameSpaces />

            <div>
            <StyledCodeViewer>
              <details onToggle={(event) => setShowNameSpaceCode(event.currentTarget.open)}>
                <summary>Ver código-fonte deste exemplo</summary>
                {showNameSpaceCode && (
                  <Suspense fallback={<p>Carregando editor de código...</p>}>
                    <CompositionsWithNameSpacesCode />
                  </Suspense>
                )}
              </details>
            </StyledCodeViewer>
            </div>

            <hr></hr>      

            <h5>Componente wrapper dedicado</h5>
            <p>O componente raiz pode ser instanciado diretamente usando:</p>
            <p><Topic>(1) nome canônico</Topic>: o nome padrão e oficial do componente
            (<Look>D</Look>) que possui o <Realce> padrão PascalCase</Realce>; ou então</p>
            <p><Topic>(2) aliases semânticos</Topic>: um nome alternativo que descreve melhor a finalidade 
            (<Look>E</Look> e <Look>F</Look>);</p>

            <br></br>

            <CompositionsWithDirectInstanciation/>

            <div>
              <StyledCodeViewer>
                <details onToggle={(event) => setShowDirectInstCode(event.currentTarget.open)}>
                  <summary>Ver código-fonte deste exemplo</summary>
                  {showDirectInstCode && (
                    <Suspense fallback={<p>Carregando editor de código...</p>}>
                      <CompositionsWithDirectInstanciationCode/>
                    </Suspense>
                  )}
                </details>
              </StyledCodeViewer>
            </div>

            <hr></hr>    

            <h5>Componentes funcionais reutilizáveis</h5>
            <p>Quando a lógica de um campo ou componente interno é necessária em várias partes do formulário ou do projeto,
              podemos criar componentes reutilizáveis com nomes que descrevem sua finalidade, como <Itl>Description</Itl>
               {" "}(<Look>G</Look>) ou{" "}
              <Itl>DiscoveryChannel</Itl> (<Look>H</Look>).</p>

            <CompositionsWithRFC/>

            <div>
              <StyledCodeViewer>
                <details onToggle={(event) => setShowDirectInstCode(event.currentTarget.open)}>
                  <summary>Ver código-fonte deste exemplo</summary>
                  {showDirectInstCode && (
                    <Suspense fallback={<p>Carregando editor de código...</p>}>
                      <CompositionsWithRFCCode/>
                    </Suspense>
                  )}
                </details>
              </StyledCodeViewer>
            </div>

          </div>


    
        </StyledFieldsBasic>
        
    </StyledDemoSection>
  );
}





const StyledFieldsBasic = styled.div`

`;
