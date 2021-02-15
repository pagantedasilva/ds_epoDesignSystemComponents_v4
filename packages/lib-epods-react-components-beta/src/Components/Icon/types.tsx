import { ICONS } from './svg';
export interface IIcon {
	icon: string;
	for?: string;
	name?: string;
	size?: string;
	color?: string;
}

export interface IIconSVG {
	icon: keyof typeof ICONS;
	size?: number | string;
	color?: string;
	for?: string;
}
