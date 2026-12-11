import { lazy, Suspense, useEffect, useState } from "react";
import styled from "styled-components";
import { StyledDemoSection } from "../demoCodes/styles/StyledDemoSection";
import { ScrollSpy, SectionHeading } from "../demoCodes/styles/StyledDemoNavigation";
import { StyledCodeViewer } from "../demoCodes/styles/StyledCodeViewer";
import { Ip, Itl, Look, Realce, Topic } from "../demoCodes/styles/StyledText";
import SearchIntro from "../demoCodes/Search/SearchIntro";
import SearchFilter from "../demoCodes/Search/SearchFilter";

const SearchIntroCode         = lazy(() => import("../demoCodes/Search/SearchIntroCode"));
const SearchFilterCode        = lazy(() => import("../demoCodes/Search/SearchFilterCode"));
const SearchResultsCodeView   = lazy(() => import("../demoCodes/Search/SearchResultsCodeView"));

const sections = [
  { id: "search-props", label: "Props" },
  { id: "search-results", label: "Tipagem dos Resultados" },
  { id: "search-assembly", label: "Montando um Search" },
  { id: "search-explicit-filter", label: "Filtragem explícita" },
];

export function SearchDemo() {
  const [activeSection, setActiveSection] = useState(sections[0].id);
  const [showIntroCode, setShowIntroCode] = useState(false);
  const [showAssemblyCode, setShowAssemblyCode] = useState(false);
  const [showFilterCode, setShowFilterCode] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visibleEntry = entries.find((entry) => entry.isIntersecting);
      if (visibleEntry) setActiveSection(visibleEntry.target.id);
    }, { rootMargin: "-20% 0px -70% 0px" });

    sections.forEach(({ id }) => {
      const heading = document.getElementById(id);
      if (heading) observer.observe(heading);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <StyledDemoSection>
      <div>
        <ScrollSpy aria-label="Navegação da demonstração Search">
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

        <h3>Search</h3>
        <p>
          Use o Search para executar buscas em dados locais ou remotos enquanto o usuário
          digita. Ele pode consultar um único conjunto de dados ou vários conjuntos, exibindo
          os resultados agrupados em um <Realce>dropdown</Realce>.
        </p>

        <SearchIntro />

        <StyledCodeViewer>
          <details onToggle={(event) => setShowIntroCode(event.currentTarget.open)}>
            <summary>Ver código-fonte...</summary>
            {showIntroCode && (
              <Suspense fallback={<p>Carregando editor de código...</p>}>
                <SearchIntroCode />
              </Suspense>
            )}
          </details>
        </StyledCodeViewer>

        <hr />
        <SectionHeading id="search-props">{sections[0].label}</SectionHeading>
        <p>O Search possui as seguintes props específicas:</p>

        <p><Topic>(1) searchConfig</Topic>: é uma prop opcional que é decomposta em:</p>
          

        <Ip>
          <Topic>👉🏻 filters</Topic>: lista de fontes de busca. Cada filtro possui{" "}
          <Itl>loadFn</Itl> (função de busca de dados), <Itl>label</Itl> (rótulo
          que indica o tipo de informação buscada) e <Itl>checked</Itl> (indica
          se o filtro está ativado). A função deve retornar uma lista de{" "}
          <Itl>TSearchResults</Itl>.
        </Ip>
        <Ip>
          <Topic>👉🏻 minSearchLength</Topic>: define o número mínimo de caracteres
          antes de iniciar a busca. O valor padrão é 3.
        </Ip>
        <p>
          Além dessas props declarativas, o Search mantém as seguintes inner props.
          Elas são gerenciadas internamente e não podem ser configuradas diretamente.
        </p>
        <Ip>
          <Topic>👉🏻 results</Topic>: inner prop que armazena um array de resultados do tipo{" "}
          <Itl>TSearchResults[]</Itl>.
        </Ip>
        <Ip>
          <Topic>👉🏻 loading</Topic>: inner prop booleana que indica se uma busca está em andamento.
        </Ip>

        <PortalInfo role="alert">
          <strong>Busca em tabelas do banco de dados.</strong>
          <p>
            O exemplo <Look>A</Look> consulta as tabelas <Itl>countries</Itl>,
            <Itl> leisure_activities</Itl> e <Itl> users</Itl>. Os dados são enviados ao
            <Itl> SearchDropdownResults</Itl> e exibidos em categorias.
          </p>
        </PortalInfo>

        <PortalInfo role="alert">
          <strong>Quando usar searchConfig no Core do Search?</strong>
          <p>
          O componente de filtragem também recebe uma prop <Itl>searchConfig</Itl>, que permite
          especificar várias buscas. É possível combinar filtros e definir buscas mais genéricas
          no <strong>Core</strong> e outras mais específicas no componente de filtragem
          (veja o exemplo <Look>B</Look>).
          </p>
        </PortalInfo>

        <p><Topic>(2) dropdownDefault</Topic>: prop booleana, definida como <strong>true</strong> por padrão,
        que indica se o Dropdown padrão será utilizado. Com <Itl>dropdownDefault = false</Itl>, é possível
        usar um Dropdown externo ou exibir os resultados em outra estrutura.
        </p>

        <hr />
        <SectionHeading id="search-results">{sections[1].label}</SectionHeading>
        <p>
          Assim como o Select define um tipo para suas opções, o Search define
          o tipo dos resultados da busca como <Itl>TSearchResults[]</Itl>.
        </p>

        <StyledCodeViewer>
          <details onToggle={(event) => setShowIntroCode(event.currentTarget.open)}>
            <summary>Ver código-fonte...</summary>
            {showIntroCode && (
              <Suspense fallback={<p>Carregando editor de código...</p>}>
                <SearchResultsCodeView />
              </Suspense>
            )}
          </details>
        </StyledCodeViewer>


        <hr />
        <SectionHeading id="search-assembly">{sections[2].label}</SectionHeading>
        <p>
          A montagem mais simples utiliza <Realce> Storage</Realce>, <Realce>Core</Realce>,{" "}
          <Realce>Dropdown</Realce> e <Realce>SearchDropdownResults</Realce>. O Storage é obrigatório,
          o Core contém o campo e o Dropdown, assim como no Select, é renderizado no <Itl>body</Itl>.
        </p>
        <p>
          Para montar um Search simples, coloque o componente Core <Itl>(search.Core, SearchCore)</Itl>{" "}
          dentro do componente pai obrigatório Storage{" "}
          <Itl>(SearchStorage, Search, search.Storage ou field.Storage)</Itl>, como no exemplo <Look>A</Look>.
        </p>

        <hr />
        <SectionHeading id="search-explicit-filter">{sections[3].label}</SectionHeading>
        <p>
          A filtragem explícita combina <Itl>SearchToolFilter</Itl> e{" "}
          <Itl>SearchToolLoaderDecor</Itl>. O usuário pode escolher quais categorias serão
          consultadas por meio de caixas de seleção HTML.
        </p>

        <SearchFilter />

        <StyledCodeViewer>
          <details onToggle={(event) => setShowFilterCode(event.currentTarget.open)}>
            <summary>Ver código-fonte...</summary>
            {showFilterCode && (
              <Suspense fallback={<p>Carregando editor de código...</p>}>
                <SearchFilterCode />
              </Suspense>
            )}
          </details>
        </StyledCodeViewer>

        <PortalWarning role="alert">
          <strong>Filtros e resultados.</strong>
          <p>
            Apenas os filtros com <Itl>checked = true</Itl> disparam consultas. Use
            <Itl> Todos</Itl> e <Itl> Nenhum</Itl> no componente de filtros para alterar
            rapidamente todas as categorias.
          </p>
        </PortalWarning>
      </div>
    </StyledDemoSection>
  );
}

const PortalInfo = styled.div`
  margin    : 1rem 0;
  padding   : 0.75rem 1rem;
  border    : 1px solid #aec9f1;
  border-radius: 0.375rem;
  background: #d7e5f8;
  color     : #153858;

  p { margin: 0.35rem 0 0; }
`;

const PortalWarning = styled.div`
  margin    : 1rem 0;
  padding   : 0.75rem 1rem;
  border    : 1px solid #ffe69c;
  border-radius: 0.375rem;
  background: #fff3cd;
  color     : #664d03;

  p { margin: 0.35rem 0 0; }
`;
