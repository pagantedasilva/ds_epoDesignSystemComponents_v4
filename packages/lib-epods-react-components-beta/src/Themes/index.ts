import './sass/main.scss';
// import 'primereact/resources/primereact.css';
// import 'primereact/resources/themes/saga-blue/theme.css';
export * from './themeProvider/ThemeProvider';

import { useStyletron as useBW, withStyle as withStyleBW } from 'baseui';
export const useStyletron = useBW;
export const withStyle = withStyleBW;

import { styled as styledBW } from 'baseui';
export const styled = styledBW;

import { LocaleProvider as LocaleProviderBW } from 'baseui';
export const LocaleProvider = LocaleProviderBW;

//TODO: review // do
import { Theme as ThemeBW } from 'baseui/theme';
import { StyleObject } from 'styletron-react';
export type Theme = ThemeBW & {
	textarea: object;
	input: object;
	button: object;
	radio: object;
	tab: object;
	dropdown: object;
	link: object;
	feedback: object;
	checkbox: object;
	toggle: object;
	notification: object;
	tooltip: object;
	panel: object;
	dialog: object;
	card: object;
};
