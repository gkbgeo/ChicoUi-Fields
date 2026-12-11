import { lazy, Suspense, useEffect, useState } from "react";
import { type TOption } from "../../src";
import styled from "styled-components";
import { StyledDemoSection } from "../demoCodes/styles/StyledDemoSection";
import { ScrollSpy, SectionHeading } from "../demoCodes/styles/StyledDemoNavigation";
import CheckerTypes from "../demoCodes/Checker/CheckerTypes";
import { Ip, Itl, Look, Realce, Topic } from "../demoCodes/styles/StyledText";
import { ChicoLink } from "../Components.tsx/Link";
import { StyledCodeViewer } from "../demoCodes/styles/StyledCodeViewer";

const CheckerTypesCode       = lazy(() => import("../demoCodes/Checker/CheckerTypesCode"));


const sections = [
  { id: "checker-props"          , label: "Props" },
  { id: "checker-assembly"       , label: "Montando o Checker" },
  { id: "checker-options-type"   , label: "As opções e sua estrutura típica" },
  { id: "checker-load-options"   , label: "Carregando as opções" },
];


type TCheckerDemoProps = {
  onNavigateToSelectSection: (sectionId: string) => void;
};

export function CheckerDemo({ onNavigateToSelectSection }: TCheckerDemoProps) {
  const [activeSection, setActiveSection] = useState(sections[0].id);
  const [showCode, setShowCode]           = useState(false);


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
          <ScrollSpy aria-label="Navegação da demonstração Checker">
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

          <h3>Checker</h3>
          <p>Use este componente quando o usuário puder escolher uma ou mais opções
            de uma lista pequena, restrita e estável, cujas opções ficam sempre visíveis.</p>
          <p>O Checker do ChicoUi é um componente que, por debaixo dos panos, é um input html de <Itl>type radio </Itl> ou <Itl>type checkbox</Itl> e 
          poderá ter distintas formas de visualização.</p>
          <p>Em <Look>A</Look>, a prop <Itl>max</Itl> não foi declarada. O valor padrão é 1,
          permitindo apenas uma opção e produzindo um comportamento equivalente ao de um input{" "}
          <Itl>type="radio"</Itl>.</p>
          <p>Em <Look>B</Look>, <Itl>max</Itl> é 3, permitindo selecionar até três opções e
          produzindo um comportamento equivalente ao de um input <Itl>type="checkbox"</Itl>.</p>
          <p>No exemplo <Look>C</Look>, o Checker tem a mesma funcionalidade do exemplo{" "}
          <Look>A</Look>, mas usa <Itl>optionAppearance="switch"</Itl>.</p>
          <p>Por fim, o exemplo <Look>D</Look> tem a mesma funcionalidade do exemplo{" "}
          <Look>B</Look>, mas usa <Itl>optionAppearance="card"</Itl>.</p>
              

          <CheckerTypes/>

          <StyledCodeViewer>
            <details onToggle={(event) => setShowCode(event.currentTarget.open)}>
              <summary>Ver código-fonte...</summary>
              {showCode && (
                <Suspense fallback={<p>Carregando editor de código...</p>}>
                  <CheckerTypesCode />
                </Suspense>
              )}
            </details>
          </StyledCodeViewer>

          {/* PROPS */}
          <hr />
          <SectionHeading id="checker-props">{sections[0].label}</SectionHeading>
          <p><Topic>(1) optionsConfig</Topic>: são as props que configuram as opções. Aqueles que podem ser definidas ou alteradas são:</p>

            <Ip><Topic>loadFn</Topic>: é a função que gerencia o carregamento de opções;</Ip>
            <Ip><Topic>options</Topic>: são as opções já formatadas (type <Itl>TOption[]</Itl>) que podem ser repassadas na montagem do componente
            quando o objetivo é carregar opções estáticas definidas no frontend.</Ip>

          <p><Topic>(2) max e min</Topic>: definem os números máximo e mínimo de opções que podem ser escolhidas. Por padrão, o Checker possui
          um valor de max padrão que é 1, o que lhe confere um comportamento equivalente ao <Itl>input type radio do html</Itl>. E se max for 
          ampliado, seu comportamento será alterado para o equivalente ao <Itl>input type checkbox do html</Itl>.</p>

          <p><Topic>(3) value</Topic>: ao contrário dos campos de texto e arquivo, no Checker, assim como no Select, value possui type <Itl>string[]</Itl>.</p>
          
          <p><Topic>(4) optionAppearance</Topic>: define como as opções serão visualizadas. Conforme já referido nos exemplos acima, o valor padrão 
          é <Itl>default</Itl>, que gera uma visualização típica de inputs radio ou checkbox. Os demais valores são{" "}
          <Itl>switch</Itl> e <Itl>card</Itl>.</p>

          <p><Topic>(5) optionsColumns</Topic>: define o número de colunas para a distribuição de opções.</p>

          <p><Topic>(6) optionsMinWidth</Topic>: define a largura mínima de cada opção.</p>

          <p><Topic>(7) formattOptionDescriptionFn</Topic>: prop que é uma função callback que formata a descrição da opção. O mesmo
          ocorre no componente de opções do Select ChicoUi (veja em <Look> todos os exemplos acima</Look>).</p>

          <PortalInfo role="alert">
            <strong>Veja na prática como funcionam as props específicas do Checker ChicoUi.</strong>
            <p>
              Navegue pelos tópicos que seguem e interaja com os campos. E não esqueça de visualizar os <Realce>códigos</Realce>. Através dos códigos
              que você consegue compreender melhor como as props são utilizadas em cada situação!
            </p>
          </PortalInfo>

          {/* Montagem */}
          <hr />
          <SectionHeading id="checker-assembly">{sections[1].label}</SectionHeading>
          <p>O Checker do ChicoUi possui uma estrutura simples. Basta usar o componente <Realce>Core</Realce> <Itl>(checker.Core, CheckerCore)
            </Itl> dentro do componente pai obrigatório <Realce>Storage</Realce> <Itl>(CheckerStorage, Checker, checker.Storage ou field.Storage)
              </Itl>. Veja os códigos dos campos acima. 
          </p>

          {/* OPÇÕES - TIPAGEM*/}
          <hr />
          <SectionHeading id="checker-options-type">{sections[2].label}</SectionHeading>
          <p>O Checker tem exatamente a mesma estrutura de opções que um{" "}
            <ChicoLink
              href="#select-options-type"
              text="Select"
              navFn={() => onNavigateToSelectSection("select-options-type")}
            />.</p>


          {/* CONFIG - TIPAGEM*/}
          <hr />
          <SectionHeading id="checker-load-options">{sections[3].label}</SectionHeading>
          <p> Um Checker poderá ser populado da mesma forma que um {" "}
            <ChicoLink
              href="#select-load-options"
              text="Select"
              navFn={() => onNavigateToSelectSection("select-load-options")}
            />.</p>
          <br>
          </br>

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

