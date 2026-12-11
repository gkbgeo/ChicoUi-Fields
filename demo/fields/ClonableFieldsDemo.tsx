import { lazy, Suspense, useEffect, useState } from "react";
import { StyledDemoSection } from "../demoCodes/styles/StyledDemoSection";
import { StyledCodeViewer } from "../demoCodes/styles/StyledCodeViewer";
import { ScrollSpy, SectionHeading } from "../demoCodes/styles/StyledDemoNavigation";
import { StylesColumn } from "../demoCodes/styles/StylesColumn";
import { Ip, Itl, Topic } from "../demoCodes/styles/StyledText";
import ClonableFieldsA from "../demoCodes/ClonableField/ClonableFieldsA";
import ClonableFieldsB from "../demoCodes/ClonableField/ClonableFieldsB";

const ClonableFieldsACode = lazy(() => import("../demoCodes/ClonableField/ClonableFieldsACode"));
const ClonableFieldsBCode = lazy(() => import("../demoCodes/ClonableField/ClonableFieldsBCode"));

const sections = [
  { id: "clonable-fields-intro", label: "ClonableFields" },
  { id: "clonable-fields-assembly", label: "Montando" },
  { id: "clonable-fields-storage", label: "Storage e props" },
];

export function ClonableFieldsDemo() {
  const [activeSection, setActiveSection] = useState(sections[0].id);
  const [showACode, setShowACode] = useState(false);
  const [showBCode, setShowBCode] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);
        if (visibleEntry) setActiveSection(visibleEntry.target.id);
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
    <StyledDemoSection style={{ gap: 0 }}>
      <ScrollSpy aria-label="Navegação da demonstração ClonableFields">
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

      <SectionHeading as="h3" id="clonable-fields-intro">ClonableFields</SectionHeading>
      <p>
        O <Itl>ClonableFields</Itl> agrupa campos relacionados e permite
        adicionar ou remover conjuntos de campos dinamicamente. É útil, por
        exemplo, quando o usuário precisa cadastrar várias informações do mesmo tipo,
        como endereços, e-mails ou produtos.
      </p>

      <hr />
      <SectionHeading as="h3" id="clonable-fields-assembly">Montando um ClonableFields</SectionHeading>
      <p>Os <strong>componentes essenciais</strong> para montar essa estrutura são:</p>
      <p><Topic>(1) ClonableFieldsStorage</Topic>: envolve o grupo e configura seu identificador,
          valores iniciais e limites de linhas.</p>
      <p><Topic>(2) ClonableFieldsRow</Topic>: renderiza uma linha para cada grupo de dados
          definido no Storage.</p>

      <p>Existem também <strong>componentes complementares</strong>:</p>
      <p><Topic>(3) ClonableFieldsBox</Topic>: ferramenta que agrupa os campos dentro de uma caixa (div);</p>
      <p><Topic>(4) Tools:</Topic>{" "}ferramentas que disponibilizam ações para gerenciar os grupos:</p>
          <Ip><Topic>👉🏻 Filter</Topic>: filtra as linhas pelos valores dos campos;</Ip>
          <Ip><Topic>👉🏻 Resume</Topic>: informa a quantidade de linhas visíveis e o total;</Ip>
          <Ip><Topic>👉🏻 Add</Topic>: adiciona uma linha, respeitando o limite configurado;</Ip>
          <Ip><Topic>👉🏻 Clean</Topic>: limpa os campos de todos os grupos;</Ip>
          <Ip><Topic>👉🏻 row.tool.Clean</Topic>: limpa os campos de uma linha específica;</Ip>

      <hr />
      <SectionHeading as="h3" id="clonable-fields-storage">
        O Componente Storage (ClonableFieldsStorage) e suas props
      </SectionHeading>
      <p><Topic>(1) clonableName</Topic>: prop obrigatória que identifica o grupo de
          campos dentro do formulário.</p>
      <p><Topic>(2) defaultGroups</Topic>: lista de valores iniciais. Cada objeto
          usa os IDs dos campos como chaves; sem valores iniciais, o Storage
          cria uma linha vazia.</p>
      <p><Topic>(3) maxGroups</Topic>: quantidade máxima de linhas que podem ser
          adicionadas.</p>
      <p><Topic>(4) minGroups</Topic>: quantidade mínima de linhas mantidas; o
          padrão é <Itl>1</Itl>.</p>
      <p><Topic>(5) children</Topic>: componentes que formam as linhas e as
          ferramentas do grupo.</p>


      <hr />
      <SectionHeading as="h3">Exemplos</SectionHeading>
      <div className="row">
        <StylesColumn className="col-md-6 column column A">
          <span className="column-span">A</span>
          <br></br>
          <ClonableFieldsA />
          
        </StylesColumn>

        <StylesColumn className="col-md-6 column column B">
          <span className="column-span">B</span>
          <br></br>
          <ClonableFieldsB />

        </StylesColumn>
        
        <StyledCodeViewer>
            <details onToggle={(event) => setShowACode(event.currentTarget.open)}>
              <summary>Ver código-fonte do exemplo <strong>A</strong></summary>
              {showACode && (
                <Suspense fallback={<p>Carregando editor de código...</p>}>
                  <ClonableFieldsACode />
                </Suspense>
              )}
            </details>
        </StyledCodeViewer>

        <StyledCodeViewer>
            <details onToggle={(event) => setShowBCode(event.currentTarget.open)}>
              <summary>Ver código-fonte do exemplo <strong>B</strong></summary>
              {showBCode && (
                <Suspense fallback={<p>Carregando editor de código...</p>}>
                  <ClonableFieldsBCode />
                </Suspense>
              )}
            </details>
        </StyledCodeViewer>

      </div>
    </StyledDemoSection>
  );
}

