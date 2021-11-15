import React from 'react';
import { borderColor, borderWidth, marginSize, paddingSize } from '../../../Utilities/utils/Theming';
import { getFormCustomProps } from '../../../Utilities/types/SharedProps';
import { getHTMLAttributes } from '../../../Utilities/utils/Funtions/data-aria-attrs';
import { ALL_STYLES } from '../../Checkbox/styles';
import { focusRing } from '../../../Themes/base/focusRing';
import { State, FormState, PseudoState } from '../../Checkbox/styles';
import * as meta from '../../../meta-data.json';

export const BaseComponentStyling = (props: any) => ({
	Root: {
		style: () => {
			return {
				alignItems: 'center',
				...marginSize('0', '0.2rem', '0', '0.2rem'),
				...paddingSize('0', '0', '0', '0'),
			};
		},
		props: {
			'data-epo': `epo-radio-${meta.version}`,
			part: `epo-radio-${meta.version}`,
			className: props.className,
			...getHTMLAttributes(props).dataProps,
		},
	},
	Label: {
		style: ({ $theme, $disabled }: any) => {
			const marginButton = props.description ? {} : { marginBottom: $theme.radio.labelPadding };
			return {
				...marginButton,
				paddingLeft: $theme.radio.labelPadding,
				alignItems: 'center',
				overflow: 'hidden',
				whiteSpace: 'nowrap' as 'nowrap',
				textOverflow: 'ellipsis',

				lineHeight: $theme.radio.labelHeight,
				fontFamily: 'var(--epods--font-secondary)',
				fontSize: $theme.radio.labelSize,
				marginRight: $theme.radio.labelHPadding,

				color: $disabled ? 'var(--epods--color-text-disabled)' : $theme.radio.labelColor, // TODO: review disabled var is not working properly
			};
		},
	},
	Input: {
		style: ({ $theme }: any) => {
			const marginButton = props.description ? {} : { margin: '0 0 ' + $theme.radio.labelPadding };
			return {
				cursor: !props.disabled ? 'pointer' : 'not-allowed',
				height: $theme.checkbox.tickSize,
				width: $theme.checkbox.tickSize,
				...marginButton,
			};
		},
		props: {
			id: props.id,
			...getHTMLAttributes(props).dataProps,
			...getFormCustomProps(props),
			tabIndex: props.tabIndex || 0,
		},
	},
	Description: {
		style: ({ $theme }: any) => {
			return {
				maxWidth: 'none',
				marginLeft: $theme.radio.descriptionMargin,
				marginBottom: $theme.radio.labelPadding,
				alignItems: 'center',
				lineHeight: $theme.radio.descriptionHeight,
				fontFamily: 'var(--epods--font-secondary)',
				fontSize: $theme.radio.descriptionSize,
				color: $theme.radio.descriptionColor,
			};
		},
		props: {
			'data-epo': `epo-radio-${meta.version}`,
			part: `epo-radio-${meta.version}`,
		},
	},
	RadioMarkOuter: {
		style: ({ $theme, $isFocused, $isHovered, $disabled, $checked }: any) => {
			const state = $checked ? State.CHECKED : State.UNCHECKED;
			const formState = props.error ? FormState.ERROR : FormState.DEFAULT;
			const pseudoState = $disabled ? PseudoState.DISABLED : $isHovered ? PseudoState.HOVER : PseudoState.DEFAULT;

			const styles = ALL_STYLES[state][formState][pseudoState];

			return {
				...marginSize('0', '0', '0', '0'),
				height: $theme.checkbox.tickSize,
				width: $theme.checkbox.tickSize,
				borderStyle: 'solid',
				...borderWidth('0.1rem'),
				...borderColor('transparent'),
				...styles,
				...($isFocused
					? styles.boxShadow
						? // merge box shadow with focus ring
						  {
								boxShadow: `${styles.boxShadow}, 0 0 0 0.2rem var(--epods--color-focus)`,
						  }
						: focusRing
					: {}),
			};
		},
	},
	RadioMarkInner: {
		style: ({ $theme, $disabled, $checked }: any) => {
			return $disabled
				? $checked
					? { backgroundColor: $theme.colors.white }
					: { backgroundColor: $theme.colors.tickFillDisabled }
				: {};
		},
	},
});
