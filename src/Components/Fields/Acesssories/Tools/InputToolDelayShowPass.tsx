import { useContext, useEffect, useState } from "react"
import styled from "styled-components"
import { FaIcon } from "../../../Utils/Icons/FaIcon"
import { faCaretLeft } from "@fortawesome/free-solid-svg-icons"
import { ComponentRenderingError } from "../../../RenderingError/ComponentRenderingError"
import { TFieldDelayShowPassProps } from "./Configs/FieldTools_I&T"
import { FieldContext } from "../../Configs/FieldContext"

export const InputToolDelayShowPass: React.FC<TFieldDelayShowPassProps> = ({
  delay = 1000,
  ...props
}) => {
  const [coords, setCoords] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isTimerActive, setIsTimerActive] = useState(false);

  const context               = useContext(FieldContext);
  const { fieldStore }        = context;
  const state                 = fieldStore;
  const value                 = (state?.value as string) || '';
  const inputId               = state?.id;
  const isVisible             = Boolean(inputId && value && isTimerActive);

  useEffect(() => {
    if (!inputId || !value) return;

    const input = document.getElementById(`${inputId}`) as HTMLInputElement | HTMLTextAreaElement | null;

    if (input) {
      const cursorPosition      = input.selectionStart || 0;
      const computed            = window.getComputedStyle(input);
      const span                = document.createElement('span');
      span.style.font           = computed.font;
      span.style.padding        = computed.padding;
      span.style.letterSpacing  = computed.letterSpacing;
      span.style.whiteSpace     = 'pre';
      span.textContent          = value.substring(0, cursorPosition);
      
      document.body.appendChild(span);
      const textWidth = span.getBoundingClientRect().width;
      document.body.removeChild(span);

      const fieldStorage = input.closest('.field-storage');
      if (!fieldStorage) {
        return;
      }

      const inputRect   = input.getBoundingClientRect();
      const storageRect = fieldStorage.getBoundingClientRect();
      const paddingLeft = parseFloat(computed.paddingLeft) || 0;
      const cursorX     = inputRect.left - storageRect.left + paddingLeft + textWidth - input.scrollLeft;
      const cursorY     = inputRect.top - storageRect.top + inputRect.height / 2;

      const animationFrameId = requestAnimationFrame(() => {
        setCoords({ x: cursorX, y: cursorY });
        setIsTimerActive(true);
      });

      const timer = setTimeout(() => {
        setIsTimerActive(false);
      }, delay);

      return () => {
        cancelAnimationFrame(animationFrameId);
        clearTimeout(timer);
      };
    }
  }, [value, inputId, delay]);

  if (!state) return null;
  if (!context || (state.type !== 'password' && state.type !== 'text')) return errorComponent;

  const shouldRender = !state?.readOnly && !state?.disabled && isVisible;
  if (!shouldRender) return null;

  return (

      <StyledBox {...props}
        className={['character-show-tool', 'field-tool', props.className].filter(Boolean).join(' ')}
        style={{
          position        : 'absolute',
          justifyContent  : 'center',
          alignItems      : 'center',
          display         : 'flex',
          left            : `${coords.x + 2}px`,
          top             : `${coords.y}px`,
          transform       : 'translateY(-50%)',
        }}>

        <div className="arrow-down">
          <FaIcon icon={faCaretLeft} />
        </div>

        <div className="last-character">
          {value[value.length - 1]}
        </div>

      </StyledBox>


  );

};

export const DelayShowPass = InputToolDelayShowPass

//--------------------------------------------------------------------------------
//                     ESTILOS
//--------------------------------------------------------------------------------

const StyledBox = styled.div`
  position  : relative;
  display   : inline-block;
  margin    : 1px;
  z-index   : 99;

  .character-show {
    background    : white;
    border        : 1px solid #d1d5db;
    border-radius : 8px;
    width         : 40px; 
    height        : 32px;
    box-init      : 0px 2px 6px rgba(0,0,0,0.15);

    .last-character {
      margin-top  : -2px;
      font-weight : bold;
    }

    .arrow-down {
      margin-top: -2px;
    }
  }
`;

//--------------------------------------------------------------------------------
//                     COMPONENTE DE ERRO
//--------------------------------------------------------------------------------
const errorComponent = <ComponentRenderingError 
                            messages={[ 
                              "Componente renderizado fora do contexto esperado.", 
                              "Este componente precisa estar dentro de um contexto de campo Input type='password'."
                            ]}
                            componentName="input.tool.DelayShowPass"  />;