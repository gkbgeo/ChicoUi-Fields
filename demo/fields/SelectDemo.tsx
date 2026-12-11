import { lazy, Suspense, useEffect, useState } from "react";
import { form, type TOption } from "../../src";
import styled from "styled-components";
import { StyledDemoSection } from "../demoCodes/styles/StyledDemoSection";
import { ScrollSpy, SectionHeading } from "../demoCodes/styles/StyledDemoNavigation";
import { StyledCodeViewer } from "../demoCodes/styles/StyledCodeViewer";
import SelectDynamicLoading from "../demoCodes/Select/SelectDynamicLoading";
import SelectStaticLoading from "../demoCodes/Select/SelectStaticLoading";
import SelectDynLoadbySearch from "../demoCodes/Select/SelectDynLoadbySearch";
import SelectAssembly from "../demoCodes/Select/SelectAssembly";
import SelectConditionLoading from "../demoCodes/Select/SelectConditionLoading";
import { Ip, Itl, Look, Realce, Topic } from "../demoCodes/styles/StyledText";
import SelectIntro from "../demoCodes/Select/SelectIntro";

const SelectTOptionsCodeViewer    = lazy(() => import("../demoCodes/Select/SelectTOptionsCodeViewer"));
const SelectStaticLoadingCode     = lazy(() => import("../demoCodes/Select/SelectStaticLoadingCode"));
const SelectDynamicLoadingCode    = lazy(() => import("../demoCodes/Select/SelectDynamicLoadingCode"));
const SelectDynLoadbySearchCode   = lazy(() => import("../demoCodes/Select/SelectDynLoadbySearchCode"));
const SelectAssemblyCode          = lazy(() => import("../demoCodes/Select/SelectAssemblyCode"));
const SelectConditionLoadingCode  = lazy(() => import("../demoCodes/Select/SelectConditionLoadingCode"));
const SelectIntroCode             = lazy(() => import("../demoCodes/Select/SelectIntroCode"));

const sections = [
  { id: "select-props"          , label: "Props" },
  { id: "select-assembly"       , label: "Montando o Select" },
  { id: "select-options-type"   , label: "As opções e sua estrutura típica" },
  { id: "select-load-options"   , label: "Carregando as opções" },
];


export function SelectDemo() {
  const [activeSection, setActiveSection]     = useState(sections[0].id);
  const [showPropsCode, setShowPropsCode]     = useState(false);
  const [showOptionsCode, setShowOptionsCode] = useState(false);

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
          <ScrollSpy aria-label="Navegação da demonstração Select">
            {sections.map((section) => (
              <a
                key           = {section.id}
                href          = {`#${section.id}`}
                className     = {activeSection === section.id ? "active" : ""}
                aria-current  = {activeSection === section.id ? "location" : undefined}
                onClick       = {() => setActiveSection(section.id)}>

                {section.label}

              </a>
            ))}
          </ScrollSpy>

          <h3>Select</h3>
          <p>
            Configure opções estáticas ou carregadas sob demanda, com busca e filtragem, agrupamento de opções colapsáveis em 
            níveis hierárquicos e seleção múltipla em um único componente.
          </p>

          <SelectIntro/>

          <StyledCodeViewer>
            <details onToggle={(event) => setShowPropsCode(event.currentTarget.open)}>
              <summary>Ver código-fonte...</summary>
              {showPropsCode && (
                <Suspense fallback={<p>Carregando editor de código...</p>}>
                  <SelectIntroCode />
                </Suspense>
              )}
            </details>
          </StyledCodeViewer>

          {/* PROPS */}
          <hr />
          <SectionHeading id="select-props">{sections[0].label}</SectionHeading>
          <p>O Select possui algumas props específicas:</p>

          <p><Topic>(1) optionsConfig</Topic>: reúne as configurações das opções que podem ser definidas ou alteradas:</p>

            <Ip><Topic>👉🏻 loadFn</Topic>: é a função que gerencia o carregamento de opções;</Ip>
            <Ip><Topic>👉🏻 pagination</Topic>: <Itl>pagination.pageSize</Itl> define o número de opções
            carregadas em cada página;</Ip>
            <Ip><Topic>👉🏻 options</Topic>: são as opções já formatadas (type <Itl>TOption[]</Itl>) que podem ser repassadas na montagem do componente
            quando o objetivo é usar opções estáticas definidas no frontend;</Ip>
            <Ip><Topic>👉🏻 searchBy</Topic>: indica as colunas do banco de dados usadas para filtrar opções
            quando o usuário digita na caixa de busca do Select;</Ip>

          <p><Topic>(2) max e min</Topic>: definem os números máximo e mínimo de opções selecionáveis.
          Por padrão, <Itl>max</Itl> é 1. Ao aumentá-lo, o campo permite selecionar várias opções.</p>

          <p><Topic>(3) value</Topic>: ao contrário dos campos de texto e arquivo, no Select e no Checker,{" "}
          <Itl>value</Itl> é do tipo <Itl>string[]</Itl>.</p>

          <PortalInfo role="alert">
            <strong>Veja na prática como funcionam as props específicas do Select ChicoUi.</strong>
            <p>
              Navegue pelos tópicos a seguir e interaja com os campos. Consulte também os <Realce>códigos</Realce>{" "}
              para entender como as props são utilizadas em cada situação.
            </p>
          </PortalInfo>

          {/* Montagem */}
          <hr />
          <SectionHeading id="select-assembly">{sections[1].label}</SectionHeading>
          <p>O Select do ChicoUi, assim como o elemento HTML <Itl>select</Itl>, possui uma estrutura composta.
            No ChicoUi, essa estrutura fica no componente <Realce>Core</Realce> <Itl>(select.Core, SelectCore)</Itl>,
            que deve estar dentro do componente pai obrigatório <Realce>Storage</Realce>
            {" "}<Itl>(SelectStorage, Select, select.Storage ou field.Storage)</Itl>:</p>
          <p><Topic>(1) componente de Display</Topic>: responsável por permitir a visualização dos valores selecionados. O dev pode utilizar
          um componente mais simples e padrão ou um componente dinâmico nativo do ChicoUi ou personalizado como nos exemplos{" "}
          <Look>G</Look>{" "}e <Look>H</Look>;</p>
          <p><Topic>(2) componente de Dropdown</Topic>: contém outros componentes, incluindo o essencial,
          que exibe as opções. Assim como no Display, é possível usar componentes utilitários nativos ou personalizados.
          </p>

         <PortalWarning role="alert">
            <strong>Displays e Dropdowns padrão</strong>
            <p>
              O Select do ChicoUi inclui, por padrão, componentes básicos de Display e Dropdown, permitindo
              uma montagem mais simples (veja o exemplo <Look>A</Look>). Para uma estrutura mais flexível,
              como um Display dinâmico com valores em botões ou um Dropdown com componentes adicionais,
              use os exemplos a seguir.
            </p>
          </PortalWarning>

          <p>Em <Look>B</Look>, há um Select múltiplo com Display padrão e um Dropdown que inclui o componente de opções
          e dois componentes utilitários. É possível selecionar todas as opções.</p>

          <p>Em <Look>C</Look>, há também um Select múltiplo, limitado a três opções. O destaque é o componente
          de Display dinâmico, cuja altura se ajusta automaticamente.</p>

          <SelectAssembly/>
    
          <StyledCodeViewer>
            <details onToggle={(event) => setShowPropsCode(event.currentTarget.open)}>
              <summary>Ver código-fonte...</summary>
              {showPropsCode && (
                <Suspense fallback={<p>Carregando editor de código...</p>}>
                  <SelectAssemblyCode />
                </Suspense>
              )}
            </details>
          </StyledCodeViewer>

          <PortalAlert role="alert">
            <strong>O componente de dropdown é renderizado no body!</strong>
            <p>
              Todos os Dropdowns são renderizados no <Itl>body</Itl> por meio de{" "}
              <Itl>ReactDOM.createPortal</Itl>. O portal evita que as opções sejam cortadas
              por contêineres ancestrais com <code>overflow: hidden/auto</code> e reduz conflitos de empilhamento visual
              (<code>z-index</code>). Como consequência, estilos definidos dentro do contêiner
              do Select não alcançam o dropdown; para personalizá-lo, use estilos globais ou
              seletores direcionados ao dropdown.
            </p>
          </PortalAlert>


          {/* OPÇÕES - TIPAGEM*/}
          <hr />
          <SectionHeading id="select-options-type">{sections[2].label}</SectionHeading>
          <p>O Select do ChicoUi usa o tipo <Itl>TOption</Itl> para suas opções e permite
          diferentes formas de exibi-las, além da apresentação padrão:</p>

          <Ip><Topic>👉🏻 grupos hierárquicos</Topic>: as opções podem ser organizadas em grupos de um nível.
          Níveis adicionais não estão disponíveis nesta versão. Veja os exemplos <Look>F</Look> e <Look>H</Look>;</Ip>

          <Ip><Topic>👉🏻 opções formatadas</Topic>: é possível personalizar a exibição das opções.
          O componente <Itl>SelectDropdownOptions</Itl> oferece funções callback para formatar a descrição
          das opções (exemplo <Look>C</Look>) e o nome dos grupos (exemplo <Look>G</Look>).</Ip>
        

          <StyledCodeViewer>
            <details onToggle={(event) => setShowOptionsCode(event.currentTarget.open)}>
              <summary>Ver código-fonte deste exemplo</summary>
              {showOptionsCode && (
                <Suspense fallback={<p>Carregando editor de código...</p>}>
                  <SelectTOptionsCodeViewer />
                </Suspense>
              )}
            </details>
          </StyledCodeViewer>

          {/* CONFIG - TIPAGEM*/}
          <hr />
          <SectionHeading id="select-load-options">{sections[3].label}</SectionHeading>
          <p>As opções de um Select podem ser carregadas de três formas:</p>
          <p><Topic>(1) static data</Topic>: declare os dados no formulário ou importe-os de outro arquivo.
          Por exemplo, no Select exibido no início desta página, a prop <Itl>optionsConfig.options</Itl>{" "}
          recebe um <Itl>TOption[]</Itl>. É a forma mais simples de carregar opções e é recomendada para listas pequenas
          que não precisam vir de um banco de dados;</p>

          <SelectStaticLoading/>

          <StyledCodeViewer>
            <details onToggle={(event) => setShowOptionsCode(event.currentTarget.open)}>
              <summary>Ver código-fonte deste exemplo</summary>
              {showOptionsCode && (
                <Suspense fallback={<p>Carregando editor de código...</p>}>
                  <SelectStaticLoadingCode />
                </Suspense>
              )}
            </details>
          </StyledCodeViewer>

          <hr />
          <p><Topic>(2) dynamic loading</Topic>: carrega opções de forma assíncrona, sob demanda
          (<Itl>lazy loading</Itl>). Isso pode ocorrer quando <Realce>(i)</Realce>{" "}o Dropdown é aberto pela primeira vez,{" "}
          <Realce>(ii)</Realce>{" "}o usuário busca opções ou <Realce>(iii)</Realce>{" "}rola a lista para carregar a próxima página.</p>
          <p>No <Itl>dynamic loading</Itl>, a prop <Itl>optionsConfig.loadFn</Itl> gerencia o carregamento.
          Ela permite criar uma função adaptada a qualquer backend e reutilizá-la em outros Selects, alterando o endpoint
          ou usando a prop <Itl>fieldId</Itl> para identificar o campo, como nos exemplos a seguir.</p>

          <p>Em <Look>E</Look>, o carregamento dinâmico é feito por uma <Itl>loadFn</Itl> e limita
          o número de opções por página com <Itl>pageSize</Itl>. O padrão é 20 e o mínimo permitido é 10.
          As opções são carregadas quando o Dropdown é aberto pela primeira vez.</p>

          <p>Em <Look>F</Look>, a <Itl>loadFn</Itl> também carrega as opções correspondentes aos valores
          iniciais do Select. As demais opções são carregadas quando o Dropdown é aberto.</p>

          <PortalInfo role="alert">
            <strong>Onde formatar os dados do backend para gerar uma estrutura correta de opções?</strong>
            <p>Como mencionado anteriormente, as opções devem ter a estrutura de um array de objetos do tipo{" "}
              <Itl>TOption[]</Itl>. Uma possibilidade é fazer com que <Itl>loadFn</Itl> retorne opções já formatadas,
              como no exemplo <Look>E</Look>. Outra possibilidade aparece no exemplo <Look>F</Look>, em que uma
              função de formatação é passada ao componente <Itl>SelectDropdownOptions</Itl> pela prop{" "}
              <Itl>formattOptionsFn</Itl>. Essa função deve retornar um objeto do tipo <Itl>TOption</Itl>.</p>
          </PortalInfo>

          <PortalAlert role="alert">
            <strong>Formatação de opções e valores pré-selecionados</strong>
            <p>
              No Select, as opções são carregadas após a abertura do Dropdown. Quando o Select inicia com valores pré-selecionados,
              as opções correspondentes a esses valores precisam estar disponíveis para que o Select possa exibi-los
              corretamente. Por isso, a função <Itl>loadFn</Itl> deve retornar as opções dos valores iniciais já
              formatadas como <Itl>TOption[]</Itl>.
            </p>
            <p>Em <Look>F</Look>, o Select inicia com valores pré-selecionados. A prop <Itl>loadFn</Itl>{" "}
            retorna as opções correspondentes, já formatadas conforme a estrutura esperada.</p>
          </PortalAlert>

          <SelectDynamicLoading/>

          <StyledCodeViewer>
            <details onToggle={(event) => setShowOptionsCode(event.currentTarget.open)}>
              <summary>Ver código-fonte deste exemplo</summary>
              {showOptionsCode && (
                <Suspense fallback={<p>Carregando editor de código...</p>}>
                  <SelectDynamicLoadingCode />
                </Suspense>
              )}
            </details>
          </StyledCodeViewer>

          <br></br>

          <p>Ao adicionar o componente de busca de opções (<Itl>SelectSearch</Itl>), é possível criar um fluxo mais dinâmico.</p>
          <p>Em <Look>G</Look>, a prop <Itl>loadFn</Itl> carrega opções conforme o usuário digita na caixa de busca.</p>

          <p>Em <Look>H</Look>, a prop <Itl>searchOptionsBy</Itl> do <Itl>SelectSearch</Itl> permite filtrar
          as opções de forma mais explícita enquanto o usuário digita.</p>

          <SelectDynLoadbySearch/>

          <PortalInfo role="alert">
            <strong>Crie seu próprio componente</strong>
            <p>Nos exemplos acima, há dois componentes de Display personalizados (<Itl>SelectDisplayCustomizedOne</Itl> e{" "}
            <Itl>SelectDisplayCustomizedTwo</Itl>). Consulte os códigos para ver diferentes formas de criar um
            componente. </p>
            <p>Em <Look>G</Look>, o estado do campo é obtido do Zustand e passado por props. O campo
            assina reativamente um campo específico no Store global (<Itl>useFormFieldStore</Itl>) e repassa
            o estado pela prop <Itl>state</Itl>. O componente não lê o Store nem o contexto diretamente.</p>
            <p>Em <Look>H</Look>, o estado do campo é acessado pelo contexto interno do próprio
            campo. O próprio componente usa <Itl>useContext(FieldContext)</Itl> para ler
            {" "}<Itl>context.fieldStore</Itl> diretamente, sem depender de um componente pai para buscar o estado
            no Zustand e repassá-lo por prop. <strong>Essa é a abordagem padrão no ChicoUi.</strong>
            </p>
          </PortalInfo>

          <StyledCodeViewer>
            <details onToggle={(event) => setShowOptionsCode(event.currentTarget.open)}>
              <summary>Ver código-fonte deste exemplo</summary>
              {showOptionsCode && (
                <Suspense fallback={<p>Carregando editor de código...</p>}>
                  <SelectDynLoadbySearchCode />
                </Suspense>
              )}
            </details>
          </StyledCodeViewer>

          <p><Topic>(3) conditional loading</Topic>: usado quando as opções dependem das regras de negócio e podem ser
          alteradas em cascata conforme valores de outros campos.</p>

          <SelectConditionLoading/>

          <p>Em <Look>J</Look>, o campo começa desabilitado, sem a prop <Itl>optionsConfig</Itl> e sem
          {" "}<Itl>label</Itl>. Suas opções dependem do valor escolhido no campo Continente. Assim, alterações
          em Continente atualizam em cascata as opções do campo País.</p>

          <p>Quando o valor do campo Continente muda, a função callback da prop <Itl>functions.afterChange</Itl>{" "}
            chama uma função que permite alterar outro campo externamente. Neste caso, atualizamos as opções,
            o rótulo e o atributo <Itl>disabled</Itl> do Select de País usando a função Zustand <Itl>setSelect</Itl>.</p>

          <StyledCodeViewer>
            <details onToggle={(event) => setShowOptionsCode(event.currentTarget.open)}>
              <summary>Ver código-fonte deste exemplo</summary>
              {showOptionsCode && (
                <Suspense fallback={<p>Carregando editor de código...</p>}>
                  <SelectConditionLoadingCode />
                </Suspense>
              )}
            </details>
          </StyledCodeViewer>

          <br>
          </br>

        </div>
    </StyledDemoSection>
  );
}

const PortalAlert = styled.div`
  margin        : 1rem 0;
  padding       : 0.75rem 1rem;
  border        : 1px solid #f1aeb5;
  border-radius : 0.375rem;
  background    : #f8d7da;
  color         : #58151c;

  p {
    margin      : 0.35rem 0 0;
  }
`;

const PortalInfo = styled.div`
  margin        : 1rem 0;
  padding       : 0.75rem 1rem;
  border        : 1px solid #aec9f1;
  border-radius : 0.375rem;
  background    : #d7e5f8;
  color         : #153858;

  p {
    margin      : 0.35rem 0 0;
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
