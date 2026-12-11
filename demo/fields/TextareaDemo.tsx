import { lazy, Suspense, useState } from "react";
import { Itl, Look } from "../demoCodes/styles/StyledText";
import { StyledDemoSection } from "../demoCodes/styles/StyledDemoSection";
import { StyledCodeViewer } from "../demoCodes/styles/StyledCodeViewer";
import Textarea from "../demoCodes/Textarea/Textarea";

const TextAreaCode = lazy(() => import("../demoCodes/Textarea/TextAreaCode"));

export function TextareaDemo() {
  const [showTextareaCode, setShowTextareaCode] = useState(false);

  return (
    <StyledDemoSection>
      <h3>Textarea</h3>

      <p>
        Use este componente quando o usuário precisar inserir textos mais extensos,
        descritivos ou com múltiplas linhas, como observações, comentários,
        justificativas ou descrições detalhadas.
      </p>

      <p>
        Por baixo dos panos, o Textarea ChicoUi utiliza um elemento{" "}
        <Itl>textarea HTML</Itl> com uma prop adicional: a prop <Itl>resize</Itl>,
        que pode assumir os seguintes valores:{" "}
        <span className="d-inline-flex flex-wrap gap-1 align-middle">
          <code className="badge bg-light text-dark border">'both'</code>
          <code className="badge bg-light text-dark border">'none'</code>
          <code className="badge bg-light text-dark border">'horizontal'</code>
          <code className="badge bg-light text-dark border">'vertical'</code> (padrão)
        </span>
        . Ela permite configurar o redimensionamento do campo sem precisar declarar
        estilos em CSS.
      </p>

      <p>
        Como você verá, além da finalidade, há poucas diferenças entre a montagem do Textarea e a do Input
        ChicoUi e seus acessórios. O Textarea é mais simples, pois não oferece um Dropdown.
        No exemplo <Look>A</Look>, o campo usa a ferramenta de contagem de caracteres
        (<Itl>{"<textarea.tool.CharCount />"}</Itl>).
      </p>

      <Textarea />

      <StyledCodeViewer>
        <details
          open={showTextareaCode}
          onToggle={(event) => setShowTextareaCode(event.currentTarget.open)}
        >
          <summary>
            {showTextareaCode ? "Ocultar código-fonte" : "Ver código-fonte..."}
          </summary>

          {showTextareaCode && (
            <Suspense fallback={<p>Carregando editor de código...</p>}>
              <TextAreaCode />
            </Suspense>
          )}
        </details>
      </StyledCodeViewer>
    </StyledDemoSection>
  );
}