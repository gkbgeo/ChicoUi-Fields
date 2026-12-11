import styled from "styled-components";
import { field, form, input, TFieldInnerProps, useFormFieldStore } from "../../../src";
import { password } from "../../../src/Components/Fields/CoreFields/SpecificalInputs/SpecificalInputs";
import { StylesColumn } from "../styles/StylesColumn";
import { CSSProperties } from "@mui/material";

const INIT_MESSAGES = { minLength   : '❌ 8 caracteres',
                        upperCase   : '❌ Uma letra maiúscula',
                        number      : '❌ Um número'}

const MESSAGE_STYLES = {
    position    :   'absolute', 
    width       :   '100%',
    top         :   '65px', 
    background  :   'white',
} as CSSProperties

const passwordRules: Record<string, (value: string) => boolean> = {
    minLength   : value => value.length >= 8,
    upperCase   : value => /[A-Z]/.test(value),
    number      : value => /\d/.test(value)
}

function passwordMngFn(state: TFieldInnerProps) {
    if (!state?.messages || 
        typeof state?.messages !== 'object' ||
        !state.focused
    ) return null

    return <div style={{border:'2px solid #1593e7f8',borderRadius:'6px',}}>{Object.entries(state.messages).map(([rule, message]) => (
                <div  key={rule}>{message as string}</div>
    ))}     </div>
}

const Tools = () => {
    const style = {position :'absolute', color: '#0077b6', display:  'flex', justifyContent: 'end'} as CSSProperties
    return  <field.Box style={style}>
                <field.tool.Clean/>
                <field.tool.TooglePass/>
            </field.Box>
}


export default function InputPass() {

    const getField = useFormFieldStore(state => state.getField)
    const setPass  = useFormFieldStore(state => state.setPassword)

    function handleConfirm (state: TFieldInnerProps): Partial<TFieldInnerProps>{
        const pass = getField('password')
        return {ready: pass.ready && state.value === pass.value}
    }

    function handlePassChange (state:TFieldInnerProps):Partial<TFieldInnerProps> {
        const value = typeof state.value === 'string' ? state.value : ''
        const messages = state.messages && typeof state.messages === 'object'
            ? Object.fromEntries(Object.entries(state.messages).map(([rule, message]) => {
                const satisfied = passwordRules[rule]?.(value) ?? false
                const updatedMessage = typeof message === 'string'
                    ? message.replace(/^(?:❌|✅)/, satisfied ? '✅' : '❌')
                    : message

                return [rule, updatedMessage]
            }))
            : state.messages
        const activeRules = messages && typeof messages === 'object'
            ? Object.keys(messages).filter(rule => passwordRules[rule])
            : []
        const ready = activeRules.length > 0 && activeRules.every(rule => passwordRules[rule](value))

        if (!ready) {
            setPass('password-confirm', {value: '', ready: false})
        }

        return {
            messages,
            ready
        }
    }


  return (

    <form.Core
          id        = {'form-input-pass'}
          className = "card card-body p-30">
          
      <FormStyles className="row">

        <StylesColumn  className="col-md-6 column column C">
            <span className="column-span">C</span>
            <password.Storage style={{position: 'relative'}}>
              <Tools/>
              <password.Core
                id          =   "password"
                stateLogger
                label       =   {"Senha"}
                messages    =   {INIT_MESSAGES}
                functions   =   {{afterChange:handlePassChange}}/>
                
              <password.Message contentManegeFn =   {passwordMngFn} 
                                style           =   {MESSAGE_STYLES}/>
            </password.Storage>

        </StylesColumn>

         <StylesColumn  className="col-md-6 column column D">
            <span className="column-span">D</span>
            <input.Storage style={{position: 'relative'}}>
              <Tools/>
              <input.Core
                id          =   "password-confirm"
                type        =   "password"
                label       =   {'Confirmar senha'}
                functions   =   {{afterChange: handleConfirm}}/>
            </input.Storage>
        </StylesColumn>
      
      </FormStyles>

    </form.Core>

  );
}

const FormStyles = styled.div`

    .display-box {
        border-radius: 6px;
    }

    .field-storage.focused {
      .display-box {
        border-color  : #86b7fe !important;
        outline       : 0;
        box-shadow    : 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
      }
    }

    .ready {
        .field-core-display-container {
            outline     : 2px solid #52b788 !important;
            box-shadow  : none !important;
        }  
    }

`