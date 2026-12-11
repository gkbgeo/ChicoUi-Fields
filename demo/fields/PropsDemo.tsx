import { lazy, Suspense, useEffect, useState } from "react";
import Props from "../demoCodes/Props/CallBackProps";

import styled from "styled-components";
import { StyledDemoSection } from "../demoCodes/styles/StyledDemoSection";
import { SectionHeading } from "../demoCodes/styles/StyledDemoNavigation";
import { Ip, Itl, ITopic, Look, Realce, Topic } from "../demoCodes/styles/StyledText";
import { PortalAlert, PortalInfo } from "../demoCodes/styles/StylesPortals";
import IntroProps from "../demoCodes/Props/IntroProps";
import ExtModProps from "../demoCodes/Props/ExtModProps";

const CallBackPropsCode   =   lazy(() => import("../demoCodes/Props/CallBackPropsCode"));
const IntroPropsCode      =   lazy(() => import("../demoCodes/Props/IntroPropsCode"));
const ExtModPropsCode     =   lazy(() => import("../demoCodes/Props/ExtModPropsCode"));

const sections = [
  { id: "types"                 , label: "Tipos de props" },
  { id: "general-especifical"   , label: "Props gerais e específicas" },
  { id: "callbacks"             , label: "Callback props" },

];

export function PropsDemo() {
  const [activeSection        , setActiveSection]         = useState(sections[0].id);
  const [showOptionsCode      , setShowOptionsCode]       = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);
        if (visibleEntry) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );

    sections.forEach(({ id }) => {
      const heading = document.getElementById(id);
      if (heading) observer.observe(heading);
    });

    return () => observer.disconnect();
  }, []);


  return (
    <StyledDemoSection>

        <StyledFieldsBasic>

          <div>
          <h3> Props</h3>

          <hr />
          <SectionHeading id="select-props">{sections[0].label}</SectionHeading>
          <p>Todos os campos do ChicoUi possuem, do ponto de vista prático, três tipos de props: </p>

          <IntroProps/>

          <p><Topic>(1) props declarativas</Topic>: são as props declaradas ao instanciar o componente.
          Podem ser genéricas, comuns a todos os campos (<Itl>id, name, etc.</Itl>), ou específicas de cada campo,
          como <Itl>optionsConfig, min e max</Itl> para <Itl>Select</Itl> e <Itl>Checker</Itl>, ou{" "}
          <Itl>list</Itl> e <Itl>suggestionsConfig</Itl> (com <Itl>suggestions</Itl>, <Itl>loadFn</Itl> e
          <Itl>minSearchLength</Itl>) para <Itl>Input</Itl>.</p>

          <StyledCodeViewer>
            <details onToggle={(event) => setShowOptionsCode(event.currentTarget.open)}>
              <summary>Ver o código-fonte e as props declarativas dos campos</summary>
              {showOptionsCode && (
                <Suspense fallback={<p>Carregando editor de código...</p>}>
                  <IntroPropsCode />
                </Suspense>
              )}
            </details>
          </StyledCodeViewer>

          <PortalInfo role="alert">
            <strong>As props id e name...</strong>
            <p>Apenas a prop <Realce>id</Realce> é obrigatória pois, se a prop <Realce>name</Realce> não for declarada, ela irá receber o 
            mesmo valor da prop id passando a existir automaticamente como uma <Realce>inner prop</Realce>.
            </p>
          </PortalInfo>

          <p><Topic>(2) inner props</Topic>: descrevem o objeto de cada campo, armazenado no <Realce>Store do Zustand</Realce>.
          Não se trata do Store inteiro, que também contém o mapa de campos e suas ações. Esse objeto é constituído por categorias
          conceituais distintas:</p>

            <Ip>
              <ITopic>👉🏻 estados</ITopic>: props que representam as condições variáveis de cada campo (por exemplo,
              {" "}<Itl>value, focused, ready</Itl> e <Itl>isDropdownOpen</Itl>);
            </Ip>

            <Ip>
              <ITopic>👉🏻 metadados</ITopic>: props que identificam ou conectam o campo ao formulário/DOM 
              (como <Itl>id, name, field</Itl> e <Itl>elementRef</Itl>); e
            </Ip>

            <Ip>
              <ITopic>👉🏻 configurações</ITopic>: são as props que definem comportamento, regras e callbacks (como <Itl>
                optionsConfig, min, max</Itl> e <Itl> functions</Itl>).
            </Ip>

          Props declarativas e <Itl>inner props</Itl> não são o mesmo conjunto. <Itl>stateLogger</Itl>,
          por exemplo, pode ser declarada e habilita a exibição do estado no console, mas não é uma inner prop.
          Já <Itl>assessed</Itl> é uma inner prop que não pode ser declarada diretamente.

          <PortalInfo role="alert">
            <strong>Altere os campos acima e visualize o console do navegador!</strong>
            <p>
              Os campos "Nome" e "País" possuem a prop <i>stateLogger</i> habilitada. Abra
              o  <Realce>console do navegador</Realce> e veja a estrutura das inner props do campo e como elas
              evoluem à medida que o campo é alterado!</p>
          </PortalInfo>

          <p><Topic>(3) props alteráveis externamente</Topic>: é o subconjunto de inner props que podem ser alteradas
          conforme as regras de negócio por meio de funções do <Realce>Store do Zustand</Realce>, como{" "}
          <Itl>setSelect</Itl> e <Itl>setInput</Itl>. Isso permite alterações em cascata nos campos que dependem
          que dependa de outro campo. No entanto, nem toda inner prop pode ser alterada por essas funções. Por exemplo,
          inner props que são metadados a exemplo de <Itl>id, name, field, etc</Itl>.</p>


          <ExtModProps/>

          <StyledCodeViewer>
              <details onToggle={(event) => setShowOptionsCode(event.currentTarget.open)}>
                <summary>Ver código-fonte deste exemplo</summary>
                {showOptionsCode && (
                  <Suspense fallback={<p>Carregando editor de código...</p>}>
                    <ExtModPropsCode />
                  </Suspense>
                )}
              </details>
            </StyledCodeViewer>

          <hr />



          <SectionHeading id="general-especifical">{sections[1].label}</SectionHeading>

            <p>Os campos do ChicoUi possuem props específicas importantes, entre elas:</p>

            <p><Topic>(1) stateLogger</Topic>: prop booleana que permite observar a evolução do <Itl>state</Itl> do campo
            (objeto de inner props armazenado no <Realce>Store do Zustand</Realce>). Abra o console do navegador.</p>

            <p><Topic>(2) shouldRender</Topic>: prop booleana que define se o campo será renderizado
            no DOM. É possível iniciar o formulário com o campo oculto ou alterar sua renderização posteriormente
            (<Look>veja os exemplos <strong>G</strong> e <strong>H</strong></Look>).</p>

            <PortalAlert role="alert">
              <strong>Mesmo não estando no DOM, estará no Store do Zustand!</strong>
              <p>
                Se o campo for instanciado, mesmo sem ser renderizado, ele será cadastrado no{" "}
                <Realce>Store do Zustand</Realce>{" "}com seu objeto de <Itl>inner props</Itl>.
              </p>
            </PortalAlert>

            <p><Topic>(3) classNameContainer</Topic>: é a classe aplicada adicionalmente ao contêiner do componente <Realce>Core</Realce> de
            cada campo, no elemento de classe <Itl>field-core-container</Itl>.</p>

            <p><Topic>(4) className</Topic>: é a classe aplicada adicionalmente ao campo dentro do componente{" "}
             <Realce>Core</Realce>.</p>

            <PortalAlert role="alert">
              <strong>A prop className nos campos Select e File.</strong>
              <p>
                Nos campos Select e File do ChicoUi, os elementos HTML nativos (<Itl>select</Itl> e{" "}
                <Itl>input type="file"</Itl>) ficam invisíveis, pois os componentes exibem elementos visuais separados.
                Por isso, a prop <Itl>className</Itl> é aplicada ao elemento visual (<Itl>.display-container</Itl>).
                Os elementos HTML nativos recebem as classes <Itl>.field</Itl> e, especificamente,{" "}
                <Itl>.select-field-hidden</Itl> ou <Itl>.file-field-hidden</Itl>.
              </p>
            </PortalAlert>

            <p><Topic>(5) ready</Topic>: indica que o campo está preenchido e válido, seja ele
            obrigatório ou não.

            O ChicoUi oferece validações simples com base nas props declaradas na montagem do campo (como <Itl>min</Itl>),
            mas também permite criar regras específicas usando funções callback, descritas no próximo tópico
            (<Look>veja os exemplos E e F</Look>).</p>

            <p><Topic>(6) focused</Topic>: indica se o campo está ou não em foco.</p>

            <p><Topic>(7) blurred</Topic>: indica se o campo já perdeu o foco pelo menos uma vez.</p>

            <p><Topic>(8) clicked</Topic>: indica se o campo foi clicado recentemente.</p>

            <p><Topic>(9) assessed</Topic>: indica se o campo já foi acessado pelo menos uma vez no formulário.</p>

            <p><Topic>(10) functions</Topic>: permite passar funções callback para eventos do campo
            (<Look>veja o tópico Callback Props</Look>).</p>

            <p><Topic>(11) messages</Topic>: permite armazenar mensagens de maneira flexível, pois é tipada como{" "}
            <Itl>any</Itl>. Essas mensagens podem ser exibidas ao usuário pelo componente <Itl>messages </Itl>
            (<Look>veja o exemplo <strong>E</strong> com onBlur</Look>).</p>

            <p><Topic>(12) label</Topic>: no ChicoUi, o rótulo é uma prop de{" "}
              <Itl>type ReactNode</Itl>{" "}que pode, inclusive, ser externamente alterada.</p>

            <p><Topic>(13) props de contexto</Topic>: situam o campo na estrutura do formulário. Indicam em qual
            formulário ele se encontra (prop <Itl>form</Itl>) e se pertence a uma estrutura clonável (prop{" "}
            <Itl>dataClonable</Itl>).</p>

            <hr></hr>

          <SectionHeading id="callback-props">{sections[2].label}</SectionHeading>

          <p>Cada campo possui a prop <Itl>functions</Itl>, que permite passar funções para lidar com os seguintes eventos:</p>

          <Ip><ITopic>(1) mouse</ITopic>:</Ip>
          <Ip><ITopic>👉🏻 onClick (clique)</ITopic>;</Ip>
          <Ip><ITopic>👉🏻 onMouseEnter (entrada do ponteiro) </ITopic>; e</Ip>
          <Ip><ITopic>👉🏻 onMouseLeave (saída do ponteiro)</ITopic>.</Ip>

          <Ip><ITopic>(2) formulário</ITopic>:</Ip>
          <Ip><ITopic>👉🏻 onBlur (perda de foco)</ITopic>;</Ip>
          <Ip><ITopic>👉🏻 onFocus (recebimento de foco)</ITopic>;</Ip>

          <Ip><ITopic>(3) alteração</ITopic>: disparados quando o valor do campo muda (prop <Itl>value</Itl>):</Ip>
          <Ip><ITopic>👉🏻 onChange (alteração do valor)</ITopic>;</Ip>
          <Ip><ITopic>👉🏻 afterChange (atualização do estado)</ITopic>;</Ip>


          <PortalInfo role="alert">
            <strong>As funções callback...</strong>
            <p>... abrangem os três tipos de props citados: podem ser declaradas na montagem do campo, são armazenadas no{" "}
              <Realce>Store do Zustand</Realce> e ainda podem ser externamente alteradas, como nos exemplos <Look>C</Look> e <Look>G</Look>.</p>
            <p>Todas recebem o estado do campo, do tipo <Itl>TFieldInnerProps</Itl>, como argumento e retornam
            {" "}<Itl>{`Partial<TFieldInnerProps>`}</Itl>. Assim, podem alterar props de estado do próprio campo,
            como mostram alguns exemplos deste módulo.</p>
          </PortalInfo>

            <p><Topic>(1) onBlur</Topic>: é disparada quando o campo perde o foco. No exemplo <Look>E</Look>, auxilia a aplicar uma máscara
            (NNNNN-NN) e informa se o campo é válido por meio das props <Itl>ready</Itl> e <Itl>messages</Itl>,
            o que também afeta dois componentes auxiliares, conforme mostra o código.</p>

            <p><Topic>(2) onChange</Topic>: é disparada entre a ação do usuário e a atualização do estado. No exemplo <Look>F</Look>,
            impede caracteres não numéricos e aplica uma máscara com "." e "-". Quando o valor atinge o formato correto, define{" "}
            <Itl>readOnly</Itl> e <Itl>ready</Itl>, exibidos pelo componente <Itl>input.tool.validationFlag.Free</Itl>.</p>

            <PortalAlert role="alert">
              <strong>Efeitos do uso de onChange.</strong>
              <p>
                Quando uma função <Itl>onChange</Itl> é utilizada, as validações simples do campo são ignoradas. No exemplo <Look>F</Look>,{" "}
                <Itl>minLength</Itl> é <strong>20</strong>, o que faria <Itl>ready</Itl> ficar como <strong>true</strong> apenas quando o campo
                tivesse 20 caracteres. Porém, <Itl>onChange</Itl> permite definir quando <Itl>ready</Itl> receberá <strong>true</strong>.</p>
            </PortalAlert>   

            <p> <Topic>(3) afterChange</Topic>: disparada após a alteração do estado. Em <Look>G</Look> irá executar uma função zustand <Itl>setInput</Itl> (utilizada
            para alterar campos dependentes). Ela irá modificar a visibilidade do campo CPF para renderizado/não renderizado sem alterar nada no seu 
            próprio campo já que retorna um objeto vazio <Itl> {`${'{}'}`}</Itl>.</p>   

            <Props />

            <StyledCodeViewer>
              <details onToggle={(event) => setShowOptionsCode(event.currentTarget.open)}>
                <summary>Ver código-fonte deste exemplo</summary>
                {showOptionsCode && (
                  <Suspense fallback={<p>Carregando editor de código...</p>}>
                    <CallBackPropsCode />
                  </Suspense>
                )}
              </details>
            </StyledCodeViewer>
            

            <hr></hr>      

          </div>


    
        </StyledFieldsBasic>
    </StyledDemoSection>
  );
}


const StyledCodeViewer = styled.div`
  details {
    overflow      : hidden;
    border-radius : 6px;
    background    : white;
  }

  summary {
    padding     : 12px 16px;
    cursor      : pointer;
    font-weight : 600;
    color       : #a7b4c0;
  }

  details[open] summary {
    border-bottom: 1px solid #dee2e6;
  }

  p {
    margin: 12px 16px;
  }
`;

const StyledFieldsBasic = styled.div`

`;

