import { ICONS } from './svg';
export interface IIcon {
	icon: string;
	for?: string;
	name?: string;
	size?: string;
	color?: string;
	style?: any;
}

export interface IIconSVG {
	icon: keyof typeof ICONS;
	size?: string;
	color?: string;
	for?: string;
	className?: string;
	style?: any;
}
