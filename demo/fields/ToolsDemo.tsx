import { lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { StyledDemoSection } from "../demoCodes/styles/StyledDemoSection";
import { StyledCodeViewer } from "../demoCodes/styles/StyledCodeViewer";
import { ScrollSpy, SectionHeading } from "../demoCodes/styles/StyledDemoNavigation";
import { StylesColumn } from "../demoCodes/styles/StylesColumn";
import { Ip, Itl, Look, Realce, Topic } from "../demoCodes/styles/StyledText";
import ToolsExampleA from "../demoCodes/Tools/ToolsExampleA";
import ToolsExampleB from "../demoCodes/Tools/ToolsExampleB";
import ToolsExampleC from "../demoCodes/Tools/ToolsExampleC";
import ToolsExampleD from "../demoCodes/Tools/ToolsExampleD";
import ToolsExampleE from "../demoCodes/Tools/ToolsExampleE";
import ToolsExampleF from "../demoCodes/Tools/ToolsExampleF";

const ToolsExampleABCode = lazy(() => import("../demoCodes/Tools/ToolsExampleABCode"));
const ToolsExampleCDCode = lazy(() => import("../demoCodes/Tools/ToolsExampleCDCode"));
const ToolsExampleECode = lazy(() => import("../demoCodes/Tools/ToolsExampleECode"));
const ToolsExampleFCode = lazy(() => import("../demoCodes/Tools/ToolsExampleFCode"));

const sections = [
  { id: "tools-intro", label: "Tools" },
  { id: "tools-general", label: "Ferramentas gerais" },
  { id: "tools-input-specific", label: "Ferramentas de Input" },
  { id: "tools-select-specific", label: "Ferramentas de Select" },
  { id: "tools-search-specific", label: "Ferramentas de Search" },
];

type TToolsDemoProps = {
  onNavigateToSearch: () => void;
};

type TExamplePanelProps = {
  letter: string;
  example: ReactNode;
  columnClass?: string;
};

function ExamplePanel({
  letter,
  example,
  columnClass = "col-md-6",
}: TExamplePanelProps) {
  return (
    <StylesColumn className={`${columnClass} column`}>
      <span className="column-span">{letter}</span>
      {example}
    </StylesColumn>
  );
}

type TExampleCodePanelProps = {
  letter: string;
  code: ReactNode;
  columnClass?: string;
};

function ExampleCodePanel({
  letter,
  code,
  columnClass = "col-md-6",
}: TExampleCodePanelProps) {
  const [showCode, setShowCode] = useState(false);

  return (
    <div className={columnClass}>
      <StyledCodeViewer>
        <details onToggle={(event) => setShowCode(event.currentTarget.open)}>
          <summary>Ver código-fonte do exemplo {letter}</summary>
          {showCode && (
            <Suspense fallback={<p>Carregando editor de código...</p>}>
              {code}
            </Suspense>
          )}
        </details>
      </StyledCodeViewer>
    </div>
  );
}

function ExampleGroup({ children }: { children: ReactNode }) {
  return (
    <div className="card card-body p-30">
      <div className="row">{children}</div>
    </div>
  );
}

export function ToolsDemo({ onNavigateToSearch }: TToolsDemoProps) {
  const [activeSection, setActiveSection] = useState(sections[0].id);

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
      <ScrollSpy aria-label="Navegação da demonstração Tools">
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

      <SectionHeading as="h3" id="tools-intro">Tools</SectionHeading>
      <p>
        Os <Itl>tools</Itl> são componentes acessórios que adicionam ações e
        informações aos campos, como limpar ou copiar um valor, abrir instruções
        e exibir indicadores. Eles devem ser renderizados dentro do contexto de
        um campo, normalmente como filhos de <Realce>field.Storage</Realce>.
      </p>
      <p>
        Posicione e agrupe as ferramentas com <Realce>field.Box</Realce>. As
        ferramentas disponíveis variam conforme o tipo de campo e podem aparecer
        ou desaparecer de acordo com o estado e o valor atual.
      </p>

      <hr />
      <SectionHeading as="h3" id="tools-general">Ferramentas gerais</SectionHeading>
      <p>
        Estas ferramentas são compartilhadas por mais de um tipo de campo e
        podem ser acessadas pelo namespace <Itl>field.tool</Itl>:
      </p>
      <p><Topic>(1) Para todos os campos</Topic>:</p>
      <Ip><Topic>👉🏻 field.tool.Clean</Topic>: limpa o valor atual do campo, quando ele não está vazio;</Ip>
      <Ip><Topic>👉🏻 field.tool.Copy</Topic>: copia para a área de transferência a descrição atual do valor, quando disponível;</Ip>
      <Ip><Topic>👉🏻 field.tool.Restore</Topic>: restaura o valor inicial quando o campo foi alterado.</Ip>
      <Ip><Topic>👉🏻 field.tool.Instructions</Topic>: apresenta instruções do campo em uma dica contextual, definida pela prop <Itl>content</Itl>.</Ip>
      <Ip><Topic>👉🏻 field.tool.Link</Topic>:  exibe um link configurado pela prop <Itl>url</Itl>, aberto em outra aba.</Ip>
      <Ip><Topic>👉🏻 field.tool.validationFlag</Topic>: grupo de indicadores de
        validação; oferece <Itl>Default</Itl> (marca de campo obrigatório),
        {" "}        <Itl>Toggle</Itl> (indicador de pronto ou inválido) e <Itl>Free</Itl>{" "}
        (conteúdo definido por uma função).</Ip>

      <p><Topic>(2) Para campos de digitação (input, search, textarea)</Topic>:</p>
      <Ip><Topic>👉🏻 field.tool.CharCount</Topic>: conta os caracteres do valor em
        campos Input e Textarea; pode mostrar o limite configurado por
        {" "}<Itl>maxLength</Itl>.</Ip>

      <p><Topic>(3) Para campos com opções (select e checker)</Topic>:</p>
      <Ip><Topic>👉🏻 field.tool.SelectAll</Topic>: permite selecionar todas as opções disponíveis até o limite
       definido pela prop <Itl>max</Itl>.</Ip>

      <p>
        Os exemplos <Look>A</Look> e <Look>B</Look> combinam essas ferramentas em um Input e em um Select.
        No exemplo <Look>A</Look>, <Itl>Clean</Itl>, <Itl>Copy</Itl>, <Itl>Link</Itl> e{" "}
        <Itl>validationFlag.Toggle</Itl> ficam antes do label; <Itl>CharCount</Itl>{" "}
        aparece abaixo, à direita. O exemplo <Look>B</Look> usa cinco opções estáticas.
      </p>
      <ExampleGroup>
        <ExamplePanel letter="A" example={<ToolsExampleA />} />
        <ExamplePanel letter="B" example={<ToolsExampleB />} />
      </ExampleGroup>
      <div className="row">
        <ExampleCodePanel
          letter="A e B"
          columnClass="col-12"
          code={<ToolsExampleABCode />}
        />
      </div>

      <hr />
      <SectionHeading as="h3" id="tools-input-specific">Ferramentas de Input</SectionHeading>
      <p>
        Estas ferramentas são específicas para Input e podem ser usadas com
        {" "}<Itl>type="password"</Itl>. Ambas também aceitam campos do tipo{" "}
        <Itl>text</Itl>.
      </p>
      <p>
        <Topic>(1) input.tool.TogglePass</Topic>: alterna o tipo do campo entre
        {" "}<Itl>password</Itl> e <Itl>text</Itl>, permitindo ocultar ou revelar o
        valor. As props <Itl>titleHidden</Itl>, <Itl>titleShow</Itl>,{" "}
        <Itl>iconDefHidden</Itl> e <Itl>iconDefShow</Itl> permitem personalizar
        títulos e ícones.
      </p>
      <p>
        <Topic>(2) input.tool.DelayShowPass</Topic>: mostra temporariamente o
        último caractere digitado junto ao cursor. A prop <Itl>delay</Itl>{" "}
        controla a duração em milissegundos e vale <Itl>1000</Itl> por padrão.
      </p>
      <p>
        No exemplo <Look>C</Look>, <Itl>TogglePass</Itl> alterna a visibilidade. No exemplo <Look>D</Look>,{" "}
        <Itl>DelayShowPass</Itl> revela por um instante o último caractere digitado.
      </p>
      <ExampleGroup>
        <ExamplePanel letter="C" example={<ToolsExampleC />} />
        <ExamplePanel letter="D" example={<ToolsExampleD />} />
      </ExampleGroup>
      <div className="row">
        <ExampleCodePanel
          letter="C e D"
          columnClass="col-12"
          code={<ToolsExampleCDCode />}
        />
      </div>

      <hr />
      <SectionHeading as="h3" id="tools-select-specific">Ferramentas de Select</SectionHeading>
      <p>As ferramentas específicas de Select disponíveis são:</p>
      <p>
        <Topic>(1) select.tool.Reload</Topic>: restaura a lista inicial de opções
        carregadas. Aparece quando há mais opções disponíveis do que o{" "}
        <Itl>pageSize</Itl>; é mais útil em Selects com carregamento e paginação.
      </p>
      <p>
        <Topic>(2) select.tool.OpCount</Topic>: mostra a quantidade de opções
        disponíveis no Select.
      </p>
      <p>
        <Topic>(3) select.tool.Selecteds</Topic>: mostra as descrições das opções
        selecionadas; é exibida quando há mais de uma seleção.
      </p>
      <p>
        No exemplo <Look>E</Look>, as opções da tabela <Itl>users</Itl> são
        buscadas no backend em páginas de 20 usuários para demonstrar ferramentas
        de contagem, seleção e recarga da lista.
      </p>
      <ExampleGroup>
        <ExamplePanel letter="E" columnClass="col-md-6" example={<ToolsExampleE />} />
      </ExampleGroup>
      <div className="row justify-content-center">
        <ExampleCodePanel letter="E" columnClass="col-md-6" code={<ToolsExampleECode />} />
      </div>

      <hr />
      <SectionHeading as="h3" id="tools-search-specific">Ferramentas de Search</SectionHeading>
      <p>As ferramentas específicas de Search disponíveis são:</p>
      <p>
        <Topic>(1) search.tool.Filter</Topic>: permite ativar ou desativar as
        fontes de busca definidas em         <Itl>searchConfig.filters</Itl>. A prop{" "}
        <Itl>label</Itl> define o texto do botão.
      </p>
      <p>
        <Topic>(2) search.tool.LoaderDecor</Topic>: mostra um ícone de busca ou
        um indicador de carregamento enquanto as fontes estão sendo consultadas.
        Também está disponível como <Itl>search.tool.LoadIcon</Itl>.
      </p>
      <p>
        Veja os exemplos <Look>A</Look> e <Look>B</Look> do{" "}
        <a
          href="#tab-search"
          onClick={(event) => {
            event.preventDefault();
            onNavigateToSearch();
          }}
        >
          Search
        </a>.
      </p>
      
    </StyledDemoSection>
  );
}
