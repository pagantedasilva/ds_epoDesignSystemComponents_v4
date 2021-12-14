import { StyleObject } from 'styletron-react';
import {
	borderColor,
	borderRadius,
	borderStyle,
	borderWidth,
	marginSize,
	paddingSize,
} from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';

export const cardRootStyle = (props: IDummyProps) => {
	return {
		...paddingSize('0rem', '0rem', '0rem', '0rem'),
		height: props.expanded ? '100%' : 'auto',
		...borderRadius('var(--epods--border-radius)'),
		...borderWidth('0.1rem'),
		...borderStyle('solid'),
		...borderColor('var(--epods--color-border)'),
		boxShadow: '0rem 0.2rem 0.4rem rgba(94, 124, 143, 0.15)',
		backgroundColor: 'var(--epods--color-bg)',
		overflow: 'hidden',
	} as StyleObject;
};

export const CardGeneralStyles = {
	cardTitleContiner: () => {
		return {
			paddingBottom: 'var(--epods--space-inset-m)',
			borderBottom: 'solid 0.1rem var(--epods--color-border)',
			display: 'flex',
			alignItems: 'flex-end',
		} as StyleObject;
	},
	cardTitleStyle: (props: IDummyProps, theme: any) => {
		const withEllipsis = props.headerEllipsis
			? {
					textOverflow: 'ellipsis',
					width: '100%',
					overflow: 'hidden',
					wordBreak: 'break-all',
					whiteSpace: 'pre',
			  }
			: {};

		return {
			...withEllipsis,
			fontFamily: theme.card.headerFontFont,
			fontSize: theme.card.headerFontSize,
			lineHeight: theme.card.headerFontHeight,
			color: 'var(--epods--color-text-primary)',
			display: 'display',
			paddingRight: 'var(--epods--space-inset-s)',
		} as StyleObject;
	},
	cardContentStyle: () => {
		const paddingValue = '0rem';

		return {
			...paddingSize(paddingValue, paddingValue, paddingValue, paddingValue),
			...marginSize(paddingValue, paddingValue, paddingValue, paddingValue),
			display: 'flex',
			flexDirection: 'column',
			height: '100%',
			alignItems: 'stretch',
			overflow: 'hidden',
		} as StyleObject;
	},

	cardBodyStyle: () => {
		const paddingValue = 'var(--epods--space-inset-m)';

		return {
			...paddingSize(paddingValue, paddingValue, paddingValue, paddingValue),
			...marginSize('0', '0', '0', '0'),
			overflowY: 'auto',
			flex: '1 1',
			position: 'relative',
			color: 'var(--epods--color-text-primary)',
		} as StyleObject;
	},
};
