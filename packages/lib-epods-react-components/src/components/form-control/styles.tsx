import { styled } from 'styletron-react';
import { Theme } from '../../themes/epo/index';


export const LabelRequiredDotError = styled('span', {
	width: '1em',
	textAlign: 'center',
	color: Theme.colors.negative,
	display: 'inline-block',
});

export const LabelRequiredDot = styled('span', {
	width: '1em',
	textAlign: 'center',
	color: Theme.colors.primary,
	display: 'inline-block',
});

export const LabelBase = {
	fontFamily: Theme.typography.fontBaseP.fontFamily,
	fontSize: Theme.typography.fontBaseP.fontSize,
	lineHeight: Theme.typography.fontBaseP.lineHeight 
};
