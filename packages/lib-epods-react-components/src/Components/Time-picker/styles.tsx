import React from 'react';
import { focusRing, focusRingNoGap } from '../../Themes/base/focusRing';
import {
	borderColor,
	borderRadius,
	borderStyle,
	borderWidth,
	marginSize,
	paddingSize,
} from '../../Utilities/utils/Theming';
import { Badge } from '../Badge';
import { MIcon } from '../Icon';
import { IDummyProps } from './types';

export const rootStyle = () => {
	return {
		fontSize: 'var(--epods--font-size-p)',
		fontFamily: 'var(--epods--font-base)',
		color: 'var(--epods--color-text-primary)',
		zIndex: 'var(--epods--zindex-dropdown)',
	};
};

export const dropdownStatusStyle = (
	$error: boolean,
	$positive: boolean,
	$isFocused: boolean,
	$disabled: boolean,
	$theme: any,
	readOnly: any,
) => {
	const focusCrtl = $isFocused
		? {
			backgroundColor: 'var(--epods--color-bg-input)',
			...focusRingNoGap,
			...borderColor('transparent !important'),
		}
		: {};

	const errorCrtl = $error
		? {
			backgroundColor: 'var(--epods--color-signal-error-bg)',
			...borderColor('var(--epods--color-signal-error-border)'),
		}
		: {};

	const positiveCrtl = $positive
		? {
			backgroundColor: 'var(--epods--color-signal-success-bg)',
			...borderColor('var(--epods--color-signal-success-border)'),
		}
		: {};

	const readonlyCtrl = readOnly
		? {
			backgroundColor: 'var(--epods--color-bg-input-readonly)',
			...borderColor('var(--epods--color-border)'),
		}
		: {};

	const defaultCrtl = {
		backgroundColor: 'var(--epods--color-bg-input)',
		...borderColor($disabled ? 'var(--epods--color-border-light)' : 'var(--epods--color-border)'),
		':hover': {
			...borderColor(
				$disabled ? 'var(--epods--color-border-light)' : 'var(--epods--color-border-active)',
			),
		},
	};

	return {
		...{
			...borderRadius('var(--epods--border-radius)'),
			...borderWidth('var(--epods--border-width)'),
		},
		...defaultCrtl,
		...positiveCrtl,
		...errorCrtl,
		...readonlyCtrl,
		...focusCrtl,
	};
};

export const InputDefaultSize = {
	lineHeight: 'var(--epods--dropdown-input-size-default)',
	height: 'var(--epods--dropdown-input-size-default)',
};

/**
 * SPACING
 */
export const inputSizesStyle = (props: any) => {
	const _size = props.size || 'default';
	return {
		fontSize: 'var(--epods--dropdown-' + _size + '-font-size)',
		fontFamily: 'var(--epods--font-base)',
		height: 'auto',
		color: 'var(--epods--color-text-primary)',
	};
};




export const defaultPaddingContainerStyles = {
	minHeight: 'calc(var(--epods--dropdown-height-default) - 2px)',
	paddingTop: 'calc((var(--epods--dropdown-height-default) - var(--epods--dropdown-input-size-default) - 2px) / 2)',
	paddingBottom:
		'calc((var(--epods--dropdown-height-default) - var(--epods--dropdown-input-size-default) - 2px) / 2)',
	paddingLeft: 'var(--epods--dropdown-padding-sides)',
};

// dropdownPaddingComboStyles
export const valueContainerPaddingStyles = ($theme: any, props: IDummyProps) => {
	const _size = props.size || 'default';
	return {
		minHeight: 'var(--epods--dropdown-' + _size + '-height)',
		alignContent: 'center',
		paddingTop: '0',
		paddingBottom: '0',
		paddingLeft: 'var(--epods--dropdown-padding-sides)',
	};
};

/**
 * CLOSE ICON
 */
export const clearIconStyle = () => {
	return {
		position: 'relative',
		zIndex: 2,
		paddingRight: '18px', // Trick to hide the original icon
	};
};

/**
 * DROPDOWN
 */
export const popOverBodyStyle = () => {
	return {
		// width: '900px',
		zIndex: 100,
		marginTop: 'var(--epods--space-inset-s)',
		boxShadow: 'var(--epods--box-shadow-third-bottom)',
		...borderRadius('var(--epods--border-radius)'),
		...borderStyle("solid"),
		...borderWidth("var(--epods--border-width)"),
		...borderColor("var(--epods--color-border-light)"),
		backgroundColor: 'var(--epods--color-bg-third-elevation)',
		overflow: 'hidden',
		...paddingSize(
			'var(--epods--dropdown-popover-padding-v)',
			'0',
			'calc(var(--epods--dropdown-popover-padding-v) - 5px)',
			'0',
		),
	};
};

export const optionContentStyle = ($theme: any, $selected: any, $isHighlighted: any, props: any) => {
	return {
		...marginSize('0', '0', '5px', '0'),
		...paddingSize(
			'var(--epods--dropdown-popover-option-padding-v)',
			'var(--epods--dropdown-popover-option-padding-h)',
			'var(--epods--dropdown-popover-option-padding-v)',
			'var(--epods--dropdown-popover-option-padding-h)',
		),
		height:
			props.size === 'large'
				? 'var(--epods--list-item-large-height)'
				: props.size === 'compact'
					? 'var(--epods--list-item-compact-height)'
					: props.size === 'mini'
						? 'var(--epods--list-item-mini-height)'
						: 'var(--epods--list-item-default-height)',
		display: 'flex',
		alignContent: 'center',
		alignItems: 'center',
		//font-size: var(--epods--font-size-p);
		fontFamily: $selected ? 'var(--epods--font-base-semibold)' : 'var(--epods--font-base)',
		fontWeight: '100',
		marginLeft: 'var(--epods--dropdown-popover-padding-h)',
		marginRight: 'var(--epods--dropdown-popover-padding-h)',
		fontSize:
			props.size === 'compact'
				? 'var(--epods--dropdown-compact-font-size)'
				: props.size === 'large'
					? 'var(--epods--dropdown-large-font-size)'
					: props.size === 'mini'
						? 'var(--epods--dropdown-mini-font-size)'
						: 'var(--epods--dropdown-default-font-size)',
		color: 'var(--epods--color-text-primary)',
		...borderWidth('var(--epods--border-width)'),
		...borderStyle('solid'),
		...borderColor($isHighlighted ? 'var(--epods--color-border-active)' : 'transparent'),
		backgroundColor: $selected ? 'var(--epods--color-bg-active)' : 'transparent',
		...borderRadius('var(--epods--border-radius)'),
		span: {
			fontFamily: 'inherit',
		},
	};
};
