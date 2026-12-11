import { lazy, Suspense, useEffect, useState } from "react";
import styled from "styled-components";
import { StyledDemoSection } from "../demoCodes/styles/StyledDemoSection";
import { ScrollSpy, SectionHeading } from "../demoCodes/styles/StyledDemoNavigation";
import { Itl, Look, Realce, Topic } from "../demoCodes/styles/StyledText";
import { StyledCodeViewer } from "../demoCodes/styles/StyledCodeViewer";
import Files from "../demoCodes/Files/Files";

const FilesCode = lazy(() => import("../demoCodes/Files/FilesCode"));

const sections = [
  { id: "file-props"          , label: "Props" },
  { id: "file-assembly"       , label: "Montando o File" }
];


type TCheckerDemoProps = {
  onNavigateToSelectSection: (sectionId: string) => void;
};

export function FileDemo({ onNavigateToSelectSection }: TCheckerDemoProps) {
  const [activeSection, setActiveSection] = useState(sections[0].id);
  const [showFilesCode, setShowFilesCode] = useState(false);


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
          <ScrollSpy aria-label="Navegação da demonstração File">
            {sections.map((section) => (
              <a
                key         = {section.id}
                href        = {`#${section.id}`}
                className   = {activeSection === section.id ? "active" : ""}
                aria-current= {activeSection === section.id ? "location" : undefined}
                onClick     = {() => setActiveSection(section.id)}>
                {section.label}
              </a>
            ))}
          </ScrollSpy>

          <h3>File</h3>
          <p>Use este componente para oferecer ao usuário um campo de arquivos mais dinâmico e flexível
            do que o elemento HTML <Itl>input type="file"</Itl>, embora seja baseado nele.</p>
          <p>O File do ChicoUi também pode incluir um <Realce>Dropdown</Realce> para exibir os arquivos
          carregados, como no exemplo <Look>A</Look>.</p>
          <p>Nos exemplos <Look>B</Look> e <Look>C</Look>, o componente de Display é dinâmico
          e seu conteúdo pode ser formatado por uma prop que recebe uma função callback.
          </p>
          <p>O File do ChicoUi também impede a duplicação de arquivos.</p>

          <Files/>

          <StyledCodeViewer>
            <details onToggle={(event) => setShowFilesCode(event.currentTarget.open)}>
              <summary>Ver código-fonte...</summary>
              {showFilesCode && (
                <Suspense fallback={<p>Carregando editor de código...</p>}>
                  <FilesCode />
                </Suspense>
              )}
            </details>
          </StyledCodeViewer>

          {/* PROPS */}
          <hr />
          <SectionHeading id="file-props">{sections[0].label}</SectionHeading>

          <p>O File do ChicoUi possui algumas props específicas:</p>

          <p><Topic>(1) maxFiles</Topic>: prop numérica que indica quantos arquivos são permitidos que, por padrão, é 1;</p>

          <p><Topic>(2) minFiles</Topic>: prop numérica que indica o número mínimo de arquivos que devem ser adicionados</p>

          <p><Topic>(3) maxSize</Topic>: prop numérica que indica o tamanho máximo da soma dos arquivos a serem adicionados.
           O padrão é 10485760 (10 Mb); e</p>

          <p><Topic>(4) value</Topic>: sendo um campo de arquivos, seu value possui <Itl> type File[]</Itl>.</p>

          <PortalInfo role="alert">
            <strong>Value: input file do html e o File do ChicoUi</strong>
            <p>
              A principal diferença é que o {'<input type="file" />'} nativo do HTML usa FileList (uma lista somente leitura 
              gerenciada pelo navegador), enquanto que o File ChicoUi usa File[] que é um array comum do JavaScript que é 
              livremente manipulável.
            </p>
          </PortalInfo>

          {/* Montagem */}
          <hr />
          <SectionHeading id="file-assembly">{sections[1].label}</SectionHeading>
          <p>O File do ChicoUi possui uma estrutura simples, que pode ser ampliada com um Dropdown
            para exibir os arquivos adicionados sem ocupar mais espaço no formulário. Nesse caso,
            o File se aproxima de um Select ou de um Input com sugestões.</p>
          <p>Para montar um File simples, basta usar o componente <Realce>Core</Realce>{" "}
            <Itl>(file.Core, FileCore)</Itl>{" "} dentro do componente pai obrigatório{" "}
            <Realce>Storage</Realce>{" "}
            <Itl>(FileStorage, File, file.Storage ou field.Storage)</Itl>{" "}como ocorre nos exemplos
            do início deste módulo.
          </p>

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

