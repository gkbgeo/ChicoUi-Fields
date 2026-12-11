import { lazy, Suspense, useEffect, useState } from "react";
import styled from "styled-components";
import { StyledDemoSection } from "../demoCodes/styles/StyledDemoSection";
import { ScrollSpy } from "../demoCodes/styles/StyledDemoNavigation";
import { Ip, Itl, Look, Realce, Topic } from "../demoCodes/styles/StyledText";
import { StyledCodeViewer } from "../demoCodes/styles/StyledCodeViewer";

import StyleFields from "../demoCodes/StylesField/StyleFields";
import StyleFieldsTwo from "../demoCodes/StylesField/StyleFieldsTwo";
import StyleFieldsThree from "../demoCodes/StylesField/StyleFieldsThree";

const StyleFieldsCode = lazy(() => import("../demoCodes/StylesField/StyleFieldsCode"));
const StyleFieldsTwoCode = lazy(() => import("../demoCodes/StylesField/StyleFieldsTwoCode"));
const StyleFieldsThreeCode = lazy(() => import("../demoCodes/StylesField/StyleFieldsThreeCode"));

const sections = [
  { id: "lifecycle-styles", label: "Estilos de ciclo de vida" },
  { id: "using-lifecycle-styles", label: "Utilizando FieldLifecycleStyles" },
];


type TCheckerDemoProps = {
  onNavigateToSelectSection: (sectionId: string) => void;
};

export function StylesFieldDemo({ onNavigateToSelectSection }: TCheckerDemoProps) {

  const [activeSection      , setActiveSection]         = useState(sections[0].id);
  const [showStyleFieldsCode, setShowStyleFieldsCode] = useState(false);
  const [showStyleFieldsTwoCode, setShowStyleFieldsTwoCode] = useState(false);
  const [showStyleFieldsThreeCode, setShowStyleFieldsThreeCode] = useState(false);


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
          <ScrollSpy aria-label="Navegação da demonstração StyleFields">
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

          <h3 id="lifecycle-styles">Estilos de ciclo de vida</h3>
          <p>Se o desenvolvedor preferir não programar manualmente os estilos para cada estado
            do campo, da renderização à submissão do formulário, poderá usar o componente{" "}
            <Itl>FieldLifecycleStyles</Itl> do ChicoUi.</p>
          <p>Ele é responsável por gerenciar a aparência 
            visual dinâmica dos campos ao longo de todo o seu ciclo de vida no formulário. Em vez de exigir regras manuais para cada combinação de interação e 
            validação, ele traduz automaticamente estados como bloqueio, primeiro acesso, foco, perda de foco e submissão inválida em tokens visuais 
            consistentes (bordas, sombras, fundos e cores) que são totalmente ajustáveis pelo dev. Dessa forma, garante feedback claro e previsível ao usuário 
            sem interferir nos estilos estruturais ou de layout aplicados externamente aos campos.  
          </p>
          <p>O componente combina seletores compostos com classes que o componente{" "}
          <Realce>Storage</Realce> assume ao longo do ciclo de vida do formulário, incluindo:</p>
          <p><Topic> (1) classes modificadoras de regras</Topic>: inclui as seguintes classes:</p> 

          <Ip><Topic>👉🏻 .required</Topic>: o cujo significado é o mesmo do html; e</Ip>
          
          <Ip><Topic>👉🏻 .ready</Topic>: indica que um campo está pronto, ou seja, não apenas está preenchido
          como também está corretamente preenchido, independente de ser ou não requerido; </Ip>

          <p><Topic> (2) classes de interação</Topic>: inclui as seguintes classes:</p>

          <Ip><Topic>👉🏻 .assessed</Topic>: indica que o campo já foi acessado pelo usuário pelo menos uma única vez; </Ip>
          
          <Ip><Topic>👉🏻 .blurred</Topic>: indica que o campo já foi acessado e já passou pelo seu primeiro desfoco; </Ip> 

          <Ip><Topic>👉🏻 .focused</Topic>: indica que o campo está com foco; </Ip> 

          <Ip><Topic>👉🏻 .disabled</Topic>: o significado é o mesmo do html; e</Ip> 

          <Ip><Topic>👉🏻 .readOnly</Topic>: o significado é o mesmo do html; </Ip> 

          <PortalWarning role="alert">
            <strong>As classes citadas dependem das props?</strong>
            <p> Todas as classes citadas que são acrescentadas ao <Realce> Storage</Realce> dependem do objeto do Store das <Itl>inner props</Itl> homônimas.</p>
          </PortalWarning>
        
          <hr></hr>

          <h3 id="using-lifecycle-styles">Utilizando o componente <strong>FieldLifecycleStyles</strong></h3>
          <p>O componente pode ser utilizado de maneira global ou local e permite estilizar as seguintes propriedades CSS,
            conforme o <Itl>type FieldVisualTokens</Itl>, que possui as seguintes subprops:</p>

          <Ip><Topic>👉🏻 <code  className="badge bg-light text-dark border">border</code></Topic>;</Ip>
          <Ip><Topic>👉🏻 <code  className="badge bg-light text-dark border">boxShadow</code></Topic>;</Ip>
          <Ip><Topic>👉🏻 <code  className="badge bg-light text-dark border">outline</code></Topic>;</Ip>
          <Ip><Topic>👉🏻 <code  className="badge bg-light text-dark border">background</code></Topic>;</Ip>
          <Ip><Topic>👉🏻 <code  className="badge bg-light text-dark border">toolColor</code></Topic>: permite alterar a cor dos ícones dos componentes <Realce>Tool</Realce>;</Ip>
          <Ip><Topic>👉🏻 <code  className="badge bg-light text-dark border">labelColor</code></Topic>: permite alterar a cor do rótulo quando ele possui a classe <Itl>.field-label</Itl>, usada nos rótulos padrão dos campos quando se declara a prop <Itl>label</Itl>;</Ip>

          <PortalInfo role="alert">
            <strong>As props do componente</strong>
            <p>As subprops listadas acima podem ser declaradas para vinte situações específicas do formulário, representadas por vinte props distintas.</p>

            <p>A lógica das props é simples e semântica:</p>
            <p><Topic>focus</Topic>, indica que o estilo será aplicado ao campo que <strong>está sob foco</strong>;</p>
            
            <p>As demais props seguem esta lógica: cada fragmento de seu nome tem uma semântica própria. Os nomes podem incluir as seguintes expressões:
            </p>
            <p><Topic>pristine</Topic>, indica que o estilo será aplicado ao campo que <strong>sequer foi acessado</strong>;</p>
            <p><Topic>Optional</Topic>, indica que o estilo será aplicado ao campo que <strong>não é obrigatório</strong>;</p>
            <p><Topic>firstFocus</Topic>, indica que o estilo será aplicado ao campo <strong> já acessado e ainda não desfocado</strong>;</p>
            <p><Topic>Ready</Topic>, indica que o estilo será aplicado ao campo <strong> já corretamente preenchido </strong>(pronto);</p>
            <p><Topic>Invalid</Topic> indica que o estilo será aplicado ao campo <strong>inválido ou preenchido incorretamente</strong>;</p>
            <p><Topic>refocus</Topic>, indica que o estilo será aplicado ao campo que <strong> está com foco </strong> e que antes já havia sido acessado e desfocado;</p>
            <p><Topic>blurred</Topic>, indica que o estilo será aplicado ao campo que <strong> NÃO está com foco</strong> e que antes já havia sido acessado e desfocado;</p>
            <p><Topic>submitted</Topic> indica que o estilo será aplicado ao campo de um formulário <strong>já submetido</strong>;</p>

            <p>Observe os exemplos práticos que seguem...</p>

          </PortalInfo>
           
            <p>No exemplo <Look>A</Look>, o formulário manifesta visualmente os erros somente após o envio.
            Neste caso estão sendo utilizadas as seguintes props:</p>
            <ul>
              <li><Realce>focus</Realce> será aplicada aos campos que possuem foco (<Itl>.focused</Itl>), sem levar em consideração as demais
              condições (borda e sombra azul).</li>  
              <li><Realce>submittedRequiredInvalid</Realce> será aplicada após a submissão do formulário apenas nos campos requeridos e 
              preenchidos incorretamente (borda e sombra vermelhas). É o caso dos campos <strong>nome</strong>, <strong>atividades</strong> e <strong>arquivo</strong></li>
              <li><Realce>submittedOptionalInvalid</Realce> será aplicada após a submissão do formulário apenas nos campos opcionais e 
              preenchidos incorretamente (borda e sombra laranjas). No campo <strong>e-mail</strong>, por exemplo, que não é obrigatório, caso ele seja 
              preenchido fora do padrão de e-mails, receberá o estilo programado pelo dev quando o formulário for submetido.</li> 
            </ul>  
            

          <StyleFields/>

          <StyledCodeViewer>
            <details onToggle={(event) => setShowStyleFieldsCode(event.currentTarget.open)}>
              <summary>Ver código-fonte...</summary>
              {showStyleFieldsCode && (
                <Suspense fallback={<p>Carregando editor de código...</p>}>
                  <StyleFieldsCode />
                </Suspense>
              )}
            </details>
          </StyledCodeViewer>

            <p>No exemplo <Look>B</Look>, o mesmo formulário manifesta visualmente os erros e acertos de cada
            campo após a perda de foco. Veja as props utilizadas:</p>
            <ul>
              <li><Realce>focus</Realce> será aplicada aos campos que possuem foco (<Itl>.focused</Itl>) quando as condições das demais
              props não estiverem atendidas.</li>  
            </ul>

            <p>As props que seguem são utilizadas para os campos <strong>nome</strong>, <strong>atividades</strong> e <strong>arquivo</strong>,
            todos eles obrigatórios são:</p>
            <ul>
              <li><Realce>blurredRequiredReady</Realce> (desfocado, requerido e pronto). Receberá borda, fundo e sombra verdes.</li>
              <li><Realce>blurredRequiredInvalid</Realce> (desfocado, requerido e inválido). Receberá borda, fundo e sombra vermelhas.</li>
            </ul> 

            
            <p>E as props restantes são para os campos não obrigatórios <strong>e-mail</strong> e <strong>estado</strong>:</p>
            <ul>
              <li><Realce>blurredOptionalInvalid</Realce> (desfocado, opcional e inválido). Receberá borda, fundo e sombra laranjas.</li>
              <li><Realce>blurredOptionalReady</Realce> (desfocado, opcional e pronto). Receberá borda, fundo e sombra verdes.</li>
            </ul> 

          <StyleFieldsTwo/>

          <StyledCodeViewer>
            <details onToggle={(event) => setShowStyleFieldsTwoCode(event.currentTarget.open)}>
              <summary>Ver código-fonte...</summary>
              {showStyleFieldsTwoCode && (
                <Suspense fallback={<p>Carregando editor de código...</p>}>
                  <StyleFieldsTwoCode />
                </Suspense>
              )}
            </details>
          </StyledCodeViewer>

          <p>No exemplo <Look>C</Look>, os estilos de cada estado de validação são mantidos durante a digitação e após o desfoco.
          Os mesmos tokens são definidos para o primeiro foco, refoco e estado desfocado.</p>
          <p>Verifique o código-fonte abaixo para mais detalhes sobre a aplicação dos estilos conforme as props.</p>

          <StyleFieldsThree/>

          <StyledCodeViewer>
            <details onToggle={(event) => setShowStyleFieldsThreeCode(event.currentTarget.open)}>
              <summary>Ver código-fonte...</summary>
              {showStyleFieldsThreeCode && (
                <Suspense fallback={<p>Carregando editor de código...</p>}>
                  <StyleFieldsThreeCode />
                </Suspense>
              )}
            </details>
          </StyledCodeViewer>

          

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

