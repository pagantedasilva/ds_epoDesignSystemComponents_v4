import { StandardEngine } from 'styletron-react';

export interface ILink {
  engine?: StandardEngine;
  label?: string;
  iconBefore?: string;
  iconAfter?: string;
  url?: string;
  children?: any;
  tooltip?: object;
  onClick?: (e?: any) => void;
  id?: any;
  name?: string;
  for?: string;
  collapsed?: boolean;
  navLink?: {
    to: string;
    label: string;
    exact?: boolean;
    strict?: boolean;
    activeStyle?: {};
    activeClassName?: string;
  };
}
