import { lazy, Suspense, useEffect, useState } from "react";
import { StyledDemoSection } from "../demoCodes/styles/StyledDemoSection";
import { StyledCodeViewer } from "../demoCodes/styles/StyledCodeViewer";
import { ScrollSpy, SectionHeading } from "../demoCodes/styles/StyledDemoNavigation";
import { StylesColumn } from "../demoCodes/styles/StylesColumn";
import { Itl, Look, Realce, Topic } from "../demoCodes/styles/StyledText";
import FormExampleA from "../demoCodes/Form/FormExampleA";

const FormExampleACode = lazy(() => import("../demoCodes/Form/FormExampleACode"));

const sections = [
  { id: "form-intro"    , label: "Form" },
  { id: "form-assembly" , label: "Montando um form" },
  { id: "form-props"    , label: "Props" },
  { id: "form-submit"   , label: "Envio de Formulário" },
];

export function FormDemo() {
  const [activeSection, setActiveSection] = useState(sections[0].id);
  const [showExampleCode, setShowExampleCode] = useState(false);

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
      <ScrollSpy aria-label="Navegação da demonstração Form">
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

      <SectionHeading as="h3" id="form-intro">Form</SectionHeading>
      <p>
        O <Itl>Form</Itl> cria um formulário e fornece um contexto para associar
        os campos registrados ao formulário correto. Também reúne ferramentas
        para limpar, restaurar, validar e enviar os dados (<Look>veja o exemplo A</Look>). 
      </p>

      <hr />
      <SectionHeading as="h3" id="form-assembly">Montando um form</SectionHeading>

      <p>Os <strong> componentes essenciais </strong>para montar um formulário são:</p>
      <p><Topic>(1) form.Core</Topic>: para envolver os campos já que ele guarda o contexto para as possíveis
      ferramentas como o botão de submissão</p>
      <p><Topic>(2) form.tool.Submit</Topic>: valida os campos e, se estiverem válidos, envia os dados ao 
        endpoint ou executa <Itl> customSubmit</Itl>.</p>

      <p>Os <strong> componentes complementares </strong>são:</p>
      <p><Topic>(3) form.tool.Clean</Topic>: limpa os valores dos campos do formulário.</p>
      <p><Topic>(4) form.tool.Restore</Topic>: restaura os valores iniciais dos campos.</p>
      <p><Topic>(5) form.tool.Dirty</Topic>: lista os campos alterados e avisa antes de sair da página com 
        alterações não salvas.</p>
      <p><Topic>(6) form.tool.SubmitStatus</Topic>: exibe o estado de envio (carregando, sucesso ou erro);</p>
      <p><Topic>(7) form.tool.Progress</Topic>: mostra separadamente o percentual de campos obrigatórios e 
        opcionais prontos.
      e </p>
      <p><Topic>(8) form.tool.ValidationSummary</Topic>: após uma tentativa inválida, mostra um resumo; 
      selecionar um item leva o foco ao campo.</p>
      <p><Topic>(9) form.Box</Topic>: agrupa as ferramentas; a prop <Itl>position</Itl>{" "}
          posiciona o grupo inteiro e aceita <code className="badge bg-light text-dark border">top-left</code>,
          <code className="badge bg-light text-dark border">top-center</code>,
          <code className="badge bg-light text-dark border">top-right</code>,
          <code className="badge bg-light text-dark border">center-left</code>,
          <code className="badge bg-light text-dark border">center</code>,
          <code className="badge bg-light text-dark border">center-right</code>,
          <code className="badge bg-light text-dark border">bottom-left</code>,
          <code className="badge bg-light text-dark border">bottom-center</code> ou
          <code className="badge bg-light text-dark border">bottom-right</code>.</p>
        
      <p>
        As ferramentas são renderizadas no local em que aparecem. Envolva-as em{" "}
        <Topic> form.Box</Topic> para posicionar e empilhar o grupo; sem{" "}
        <Itl>position</Itl>, o contêiner permanece no fluxo normal. Para usar um portal,
        envolva o próprio <Topic> form.Box</Topic> em um portal criado pela aplicação.
      </p>

      <hr />
      <SectionHeading as="h3" id="form-props">Props de Form</SectionHeading>
      <p><Topic>(1) id</Topic>: obrigatório; identifica o formulário e associa os campos registrados ao contexto 
      correto.</p>
      <p><Topic>(2) endpoint</Topic>: opcional; necessário para o envio padrão de <Itl>form.tool.Submit</Itl>, 
      que envia os dados via POST. Sem ele, use <Itl>customSubmit</Itl>.</p>
      <p><Topic>(3) children</Topic>: campos, ferramentas e demais elementos que compõem o formulário.</p>
      <p><Topic>(4) demais props</Topic>: atributos HTML padrão de <Itl>&lt;form&gt;</Itl>, como{" "}
      <Itl>className</Itl> e <Itl>autoComplete</Itl>.</p>

      <hr />
      <SectionHeading as="h3" id="form-submit">Envio de Formulário</SectionHeading>
      <p>
        Para enviar os dados, use <Topic>form.tool.Submit</Topic>, que valida os campos antes de
        prosseguir. Por padrão, faz uma requisição <Itl>POST</Itl> para o <Itl>endpoint</Itl> do formulário
        usando <Itl>FormData</Itl>. Suas principais props são:
      </p>
      <p>O exemplo A usa <Itl>customSubmit</Itl> para simular o envio sem depender de um endpoint.</p>
      <p><Topic>(1) method</Topic>: define o método HTTP usado no envio padrão.
          Aceita{" "}
          <code className="badge bg-light text-dark border"> POST</code>,
          <code className="badge bg-light text-dark border"> PUT</code>,
          <code className="badge bg-light text-dark border"> PATCH</code>;
          o padrão é{" "}
          <Itl>POST</Itl>.</p>
        <p><Topic>(2) buildFormData</Topic>: recebe os campos válidos e retorna um
          <Itl> FormData</Itl>. Use-a para renomear chaves, agrupar dados ou definir
          uma estrutura personalizada, mantendo o envio padrão ao endpoint.</p>
          <p><Topic>(3) customSubmit</Topic>: recebe os campos válidos para executar
          uma operação de envio própria, por exemplo com Axios ou uma API diferente.
          Quando informada, substitui o envio padrão e não depende da prop <Itl>endpoint</Itl>.</p>
          <p><Topic>(4) responseManager</Topic>: recebe a resposta do envio padrão para
          tratamento personalizado. Não é usada junto com <Itl>customSubmit</Itl>.</p>
           <p><Topic>(5) disabled</Topic>, <Topic>className</Topic> e
          <Topic> children</Topic>: props padrão do botão; <Itl> children</Itl> define
              o conteúdo visível do botão.</p>
    

      <div className="row">
        <StylesColumn className="col-md-12 column">
          <span className="column-span">A</span>
          <br />
          <FormExampleA />
        </StylesColumn>

        <StyledCodeViewer>
          <details onToggle={(event) => setShowExampleCode(event.currentTarget.open)}>
            <summary>Ver código-fonte do exemplo <strong>A</strong></summary>
            {showExampleCode && (
              <Suspense fallback={<p>Carregando editor de código...</p>}>
                <FormExampleACode />
              </Suspense>
            )}
          </details>
        </StyledCodeViewer>
      </div>
    </StyledDemoSection>
  );
}
