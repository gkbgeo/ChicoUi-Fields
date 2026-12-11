import { lazy, Suspense, useEffect, useState } from "react";
import styled from "styled-components";
import { StyledDemoSection } from "../demoCodes/styles/StyledDemoSection";
import { ScrollSpy, SectionHeading } from "../demoCodes/styles/StyledDemoNavigation";
import { Ip, Itl, ITopic, Look, Realce, Topic } from "../demoCodes/styles/StyledText";
import { StyledCodeViewer } from "../demoCodes/styles/StyledCodeViewer";
import Inputs from "../demoCodes/Inputs/Inputs";
import InputPass from "../demoCodes/Inputs/InputPass";

const InputPassCode   = lazy(() => import("../demoCodes/Inputs/InputPassCode"));
const InputsCode      = lazy(() => import("../demoCodes/Inputs/InputsCode"));

const sections = [
  { id: "input-props"          , label: "Props" },
  { id: "input-assembly"       , label: "Montando o Input" },
  { id: "other-inputs"         , label: "Inputs semânticos" },
];


type TCheckerDemoProps = {
  onNavigateToSelectSection: (sectionId: string) => void;
};

export function InputDemo({ onNavigateToSelectSection }: TCheckerDemoProps) {
  const [activeSection, setActiveSection] = useState(sections[0].id);
  const [showInputsCode, setShowInputsCode] = useState(false);
  const [showInputPassCode, setShowInputPassCode] = useState(false);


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

        <div>
          <ScrollSpy aria-label="Navegação da demonstração Input">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={activeSection === section.id ? "active" : ""}
                aria-current={activeSection === section.id ? "location" : undefined}
                onClick={() => setActiveSection(section.id)}
              >
                {section.label}
              </a>
            ))}
          </ScrollSpy>

          <h3>Input</h3>
          <p>Use este componente para oferecer um campo de texto cujo valor representa uma unidade
            de informação curta e indivisível.</p>
          <p>Por baixo dos panos, o Input do ChicoUi utiliza um elemento HTML <Itl>input</Itl> com tipos como{" "}
            <Itl>text, number, password, email</Itl> e os tipos relacionados a data e hora
            (<Itl>datetime-local, date, month, etc.</Itl>).</p>
          <p>Além disso, o Input pode incluir um <Realce>Dropdown</Realce> para carregar uma lista de sugestões.</p>

          <Inputs/>

          <StyledCodeViewer>
            <details onToggle={(event) => setShowInputsCode(event.currentTarget.open)}>
              <summary>Ver código-fonte...</summary>
              {showInputsCode && (
                <Suspense fallback={<p>Carregando editor de código...</p>}>
                  <InputsCode />
                </Suspense>
              )}
            </details>
          </StyledCodeViewer>

          {/* PROPS */}
          <hr />
          <SectionHeading id="input-props">{sections[0].label}</SectionHeading>

          <p>O Input do ChicoUi também possui props que não existem no elemento HTML <Itl>input</Itl>. Veja as principais:</p>

          <p><Topic>(1) suggestionsConfig</Topic>: reúne as configurações das sugestões de preenchimento, equivalentes
          ao atributo <Itl>list</Itl> do elemento HTML <Itl>input</Itl>:</p>

            <Ip><Topic>👉🏻 loadFn</Topic>: é a função que gerencia o carregamento de sugestões;</Ip>
            <Ip><Topic>👉🏻 suggestions</Topic>: sugestões já formatadas (<Itl>string[]</Itl>), que podem ser declaradas
            na montagem do componente quando a lista é estática;</Ip>
            <Ip><Topic>👉🏻 minSearchLength</Topic>: é o número mínimo de caracteres para que o mecanismo de sugestões comece
            a operar; </Ip>

          <PortalInfo role="alert">
            <strong>Sugestões no Input ChicoUi.</strong>
            <p>
              Consulte as configurações de sugestões no exemplo <Look>B</Look> e veja os <Realce>códigos</Realce>
              para entender como as props são utilizadas.
            </p>
          </PortalInfo>

          <p><Topic>(2) value</Topic>: por ser um campo de texto, o valor de <Itl>value</Itl> é do tipo <Itl>string</Itl>.</p>


          {/* Montagem */}
          <hr />
          <SectionHeading id="input-assembly">{sections[1].label}</SectionHeading>
          <p>O Input do ChicoUi possui uma estrutura simples, mas pode se tornar composta quando é necessário utilizar um
            dropdown de sugestões, aproximando-se de um Select ou até mesmo de um File.</p>
          <p>Para montar um Input simples, basta usar o componente <Realce>Core</Realce>{" "}
            <Itl>(input.Core, InputCore)</Itl>{" "}
          dentro do componente pai obrigatório{" "}
            <Realce>Storage</Realce>{" "}
            <Itl>(InputStorage, Input, input.Storage ou field.Storage)</Itl>{" "}como ocorre 
            no exemplo <Look>A</Look>. Para usar um Input com sugestões, consulte o código do exemplo <Look>B</Look>.
          </p>

          <hr />
                  
          <SectionHeading id="other-inputs">{sections[2].label}</SectionHeading>
          
          <br></br>
          <InputPass/>

           <StyledCodeViewer>
            <details onToggle={(event) => setShowInputPassCode(event.currentTarget.open)}>
              <summary>Ver código-fonte...</summary>
              {showInputPassCode && (
                <Suspense fallback={<p>Carregando editor de código...</p>}>
                  <InputPassCode />
                </Suspense>
              )}
            </details>
          </StyledCodeViewer>

          <p>O Input do ChicoUi pode assumir formas de declaração semântica conforme os objetivos: </p>
            <Ip>
              <ITopic>👉🏻 Password</ITopic>: use as declarações semânticas <Itl>password e Password</Itl> se o objetivo 
              é obter um <Itl>input type="password"</Itl>; 
            </Ip>
            <Ip>
              <ITopic>👉🏻 Number</ITopic>: use as declarações semânticas <Itl>number e Number</Itl> se o objetivo 
              é obter um <Itl>input type="number"</Itl>; 
            </Ip>
            <Ip>
              <ITopic>👉🏻 Mail</ITopic>: use as declarações semânticas <Itl>mail e Mail</Itl> se o objetivo 
              é obter um <Itl>input type="email"</Itl>; e
            </Ip>
            <Ip>
              <ITopic>👉🏻 Time</ITopic>: use as declarações semânticas <Itl>time e Time</Itl> se o objetivo 
              é obter um input com informações de data e tempo (<Itl>datetime-local, date, month, etc</Itl>).
            </Ip>

          <PortalWarning role="alert">
            <strong>Inputs semânticos são inputs.</strong>
            <p>
              Do ponto de vista lógico, nada diferencia um Input de um input semântico.
              Todas as configurações de props são as mesmas. A diferença é que um input semântico permite
              compreender o código com maior clareza. Observe os exemplos: temos
              um Input normal (type="text") no exemplo <Look>C</Look> e o input semântico <Itl>Password</Itl> no{" "}
              exemplo <Look>D</Look>.
            </p>
          </PortalWarning>

          <br></br>

        </div>

    </StyledDemoSection>

  );

}

const PortalInfo = styled.div`
  margin        : 1rem 0;
  padding       : 0.75rem 1rem;
  border        : 1px solid #aec9f1;
  border-radius : 0.375rem;
  background    : #d7e5f8;
  color         : #153858;

  p {
    margin: 0.35rem 0 0;
  }
`;

const PortalWarning = styled.div`
  margin        : 1rem 0;
  padding       : 0.75rem 1rem;
  border        : 1px solid #ffe69c;
  border-radius : 0.375rem;
  background    : #fff3cd;
  color         : #664d03;

  p {
    margin: 0.35rem 0 0;
  }
`;

