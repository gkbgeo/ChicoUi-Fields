/* eslint-disable @typescript-eslint/no-explicit-any */
import { CSSVariables } from "@fortawesome/react-fontawesome";
import { ButtonHTMLAttributes, ReactNode,  } from "react";

export interface IFaIcon extends ButtonHTMLAttributes<HTMLButtonElement> {
    icon?           :   any;
    titleBody?      :   ReactNode;
    titleHeader?    :   ReactNode;
    onClick?        :   (args: any) => void;
    onMouseOver?    :   () => void;
    onMouseOut?     :   () => void;
    onClickArgs?    :   any;
    styleContainer? :   React.CSSProperties;
    position?       :   'top' | 'bottom' | 'left' | 'right';
    className?      :   string;
    style?          :   React.CSSProperties & CSSVariables;
    children?       :   ReactNode
}

export interface ITitleDefault {
    type            :   'default'
    title           :   string
}

export interface ITitleExplanation {
    type            :   'info'
    titleBody       :   string[]
    titleHeader     :   string
}

export interface IconStylesDefault {
    color?          :   string,
    height?         :   string,
    width?          :   string,
    fontSize?       :   string,
}
