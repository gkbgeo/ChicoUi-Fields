/* eslint-disable react-refresh/only-export-components */
import styled, { css } from "styled-components";
import { TFieldInnerProps } from "../GlobalStates/FormField_I&T";


export function contextFileStyleClass (state:TFieldInnerProps, dragOver?: boolean): string {

  const dragOverClass  =  dragOver 
                          && !state.readOnly
                          && !state.disabled    ?   'drag-over-style'   : ''
  return dragOverClass 
}


export function contextStyleClass(state: TFieldInnerProps): string {

  const clicked       = state.clicked && !state.readOnly && !state.disabled
  const isEmp         = state.value?.length === 0
  const ddopen        ='isDropdownOpen' in state ? (state.isDropdownOpen ? 'ddopen' : '') : '';  
  const readyClass    = state.ready       ? 'ready'       : '';
  const clickedClass  = clicked           ? 'clicked'     : '';
  const readOnlyClass = state.readOnly    ? 'readonly'    : '';
  const disableClass  = state.disabled    ? 'disabled'    : '';
  const focusedClass  = state.focused     ? 'focused'     : '';
  const requiredClass = state.required    ? 'required'    : '';
  const assessedClass = state.assessed    ? 'assessed'    : '';
  const emptyClass    = isEmp             ? 'empty'       : '';
  const blurredClass  = state.blurred     ? 'blurred'     : '';

  const classes = [ readyClass, 
                    disableClass, 
                    clickedClass, 
                    readOnlyClass, 
                    focusedClass, 
                    requiredClass, 
                    emptyClass,
                    ddopen,
                    blurredClass, 
                    assessedClass].filter(Boolean);
  
  return classes.join(' ');
}





export const InternalFieldStyles = styled.div`
      box-sizing    : border-box;
      margin        : 10px 5px 10px 5px;
      width         : 100%;

      input[type='text']    , 
      input[type='password'],
      input[type='search']  ,
      input[type='number']  ,
      input[type='url']     ,
      input[type='email']   ,
      input[type='datetime-local'], 
      input[type='date']    , 
      input[type='week']    , 
      input[type='month']   , 
      textarea {
        background          : transparent;
        outline             : none;
        -webkit-appearance  : none;
        -moz-appearance     : none;
        appearance          : none;
      }

      .field-core-container {
        width             : 100%;
      }

`

