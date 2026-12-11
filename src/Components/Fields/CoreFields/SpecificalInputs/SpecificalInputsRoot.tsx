/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-expressions */
import {  FC,
          memo } from "react";
import { input } from "../Input/Input";
import { TInputFieldProps } from "../../GlobalStates/FormField_I&T";
import { TTimeFieldTypes } from "../../GlobalStates/FormField_I&T";


function generateInputEspecificalField(
  inputField : 'time' | 'password' | 'email' | 'number',
  props      : any, 
  minProp?   : string | number,
  maxProp?   : string | number,
) {

  const configs = {
    time: {
      className       : 'field input-field input-time-field',
      specificProps   : { min: minProp, max: maxProp, type: props.type }
    },
    email: {
      className       : 'field input-field input-email-field',
      specificProps   : { type: 'email', minLength: minProp, maxLength: maxProp }
    },
    password: {
      className       : 'field input-field input-password-field',
      specificProps   : {type: 'password',  minLength: minProp, maxLength: maxProp }
    },
    number: {
      className       : 'field input-field input-number-field',
      specificProps   : {type: 'number',  min: minProp, max: maxProp }
    } 
  };

  const currentConfig = configs[inputField];

  return (

    <input.Core
      {...props} 
      className={[currentConfig.className, props.className].filter(Boolean).join(" ")}
      {...currentConfig.specificProps}/>

  );

}

export const TimeCore: FC<TInputFieldProps & {type: TTimeFieldTypes} > = ({ ...props}) => {
  return generateInputEspecificalField(
          'time', 
          props,
          props.min, 
          props.max)
}
export const Time = memo(TimeCore)

export const MailCore: FC<TInputFieldProps> = ({...props}) => {
  return generateInputEspecificalField(
          'email', 
          props, 
          props.minLength, 
          props.maxLength  )
}
export const Mail = memo(MailCore)

export const PasswordCore: FC<TInputFieldProps> = ({...props}) => {
  return generateInputEspecificalField(
          'password',  
          props, 
          props.minLength, 
          props.maxLength  )
}
export const Password = memo(PasswordCore)

export const NumberCore: FC<TInputFieldProps> = ({...props}) => {
  return generateInputEspecificalField(
          'number',  
          props, 
          props.min, 
          props.max )
}
export const Number = memo(NumberCore)