import React from 'react';
import { focusRingNoGap } from '../../Themes/base/focusRing';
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
		fontSize: 'var(--epods--dropdrown-text-size)',
		fontFamily: 'var(--epods--font-base)',
		color: 'var(--epods--dropdrown-text-color)',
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
				backgroundColor: 'var(--epods--dropdown-background-focus-color)',
				...focusRingNoGap,
				...borderColor('transparent !important'),
		  }
		: {};

	const errorCrtl = $error
		? {
				backgroundColor: 'var(--epods--dropdown-background-error-color)',
				...borderColor('var(--epods--dropdown-border-error-color)'),
		  }
		: {};

	const positiveCrtl = $positive
		? {
				backgroundColor: 'var(--epods--dropdown-background-positive-color)',
				...borderColor('var(--epods--dropdown-border-positive-color)'),
		  }
		: {};

	const readonlyCtrl = readOnly
		? {
				backgroundColor: 'var(--epods--dropdown-background-readonly-color)',
				...borderColor('var(--epods--dropdown-border-readonly-color)'),
		  }
		: {};

	const defaultCrtl = {
		backgroundColor: 'var(--epods--dropdown-background-color)',
		...borderColor('var(--epods--dropdown-border-color)'),
		':hover': {
			...borderColor(
				$disabled ? 'var(--epods--dropdown-border-color)' : 'var(--epods--dropdown-background-color-hover)',
			),
		},
	};

	return {
		...{
			...borderRadius('var(--epods--dropdrown-border-radius)'),
			...borderWidth('var(--epods--dropdrown-border-width)'),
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
		fontFamily: 'var(--epods--font-secondary)',
		height: 'auto',
	};
};

export const inputPresetMultiStyle = (props: any) => {
	let hideInput = {};
	if (props.preset === 'multi' || props.preset === 'multi-tags') {
		hideInput = {
			height: '0rem',
			width: '0rem',
			position: 'absolute',
		};
	}
	return hideInput;
};
// dropdownInputBadge
export const valueContainerInputBadge = (_props: IDummyProps) => {
	if (_props.badge) {
		return {
			display: 'flex',
			justifyContent: _props.multi ? 'space-between' : 'flex-end',
			flexDirection: 'row-reverse',
		};
	} else {
		return {};
	}
};

export const defaultPaddingContainerStyles = {
	minHeight: 'calc(var(--epods--dropdown-height-default) - 0.2rem)',
	paddingTop:
		'calc((var(--epods--dropdown-height-default) - var(--epods--dropdown-input-size-default) - 0.2rem) / 2)',
	paddingBottom:
		'calc((var(--epods--dropdown-height-default) - var(--epods--dropdown-input-size-default) - 0.2rem) / 2)',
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
		paddingLeft:
			props.type === 'search'
				? 'var(--epods--dropdown-padding-left-icon)'
				: 'var(--epods--dropdown-padding-sides)',
	};
};

/**
 * CLOSE ICON
 */
export const clearIconStyle = () => {
	return {
		position: 'relative',
		zIndex: 2,
		paddingRight: '1.8rem', // Trick to hide the original icon
	};
};
export const closeIconStyle = (props: any, $isFocused: boolean) => {
	if (props.clearable && $isFocused && props.value && props.value?.length > 0) {
		return {
			':before': {
				content: "'close' !important",
				fontFamily: 'Material Icons',
				display: 'block',
				position: 'absolute',
				zIndex: 1,
				color: 'black',
				fontSize: '1.8rem',
			},
			cursor: 'pointer',
			...props.IconsContainerStyle,
		};
	}
	return { cursor: 'pointer', ...props.IconsContainerStyle };
};

/**
 * DROPDOWN
 */
export const popOverBodyStyle = () => {
	return {
		zIndex: 100,
		boxShadow: '0rem 0rem 1rem rgba(0, 0, 0, 0.25)',
		...borderRadius('var(--epods--dropdrown-border-radius)'),
		backgroundColor: 'var(--epods--dropdown-panels-color-bg)',
		overflow: 'hidden',
		...paddingSize(
			'var(--epods--dropdown-popover-padding-v)',
			'0',
			'calc(var(--epods--dropdown-popover-padding-v) - 0.5rem)',
			'0',
		),
	};
};

export const optionContentStyle = ($theme: any, $selected: any, $isHighlighted: any, props: any) => {
	return {
		...marginSize('0', '0', '0.5rem', '0'),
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
		fontFamily: $selected ? 'var(--epods--font-secondary-semibold)' : 'var(--epods--font-secondary)',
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
		...borderWidth('0.1rem'),
		...borderStyle('solid'),
		...borderColor($isHighlighted ? 'var(--epods--dropdown-popover-option-border-color-hover)' : 'transparent'),
		backgroundColor: $selected && props.preset != 'multi' ? 'var(--epods--color-bg-active)' : 'transparent',
		...borderRadius('var(--epods--dropdrown-border-radius)'),
		span: {
			fontFamily: 'inherit',
		},
	};
};

/**
 * TAGS OVERRIDES
 */

export const tagOverrideDropdown = (props: any) => {
	const tagBorderColor = (disabled: boolean) => {
		if (props.readOnly) {
			return borderColor('var(--epods--dropdown-multi-tag-readonly-border-color)');
		}
		if (disabled) {
			return borderColor('var(--epods--dropdown-multi-tag-disabled-border-color)');
		}
		return borderColor('var(--epods--dropdown-multi-tag-border-color)');
	};

	const _fontSize =
		props.size === 'compact'
			? 'min(var(--epods--dropdown-compact-font-size), 1.8rem)'
			: props.size === 'large'
			? 'min(var(--epods--dropdown-large-font-size), 1.8rem)'
			: props.size === 'mini'
			? 'min(var(--epods--dropdown-mini-font-size), 1.8rem)'
			: 'min(var(--epods--dropdown-default-font-size), 1.8rem)';

	return {
		props: {
			overrides: {
				Root: {
					style: ({ $theme, $disabled }: any) => {
						return {
							paddingRight: $disabled ? '0.8rem' : '0',
							paddingLeft: '0.8rem',
							paddingTop: props.size === 'mini' || props.size === 'compact' ? '0' : '0.1rem',
							paddingBottom: props.size === 'mini' || props.size === 'compact' ? '0' : '0.1rem',
							...borderRadius('var(--epods--dropdown-multi-tag-border-radius)'),
							...borderWidth('0.1rem'),
							...tagBorderColor($disabled),
							color: props.readOnly
								? 'var(--epods--dropdown-multi-tag-color)'
								: $disabled
								? 'var(--epods--dropdown-multi-tag-disabled-color)'
								: 'var(--epods--dropdown-multi-tag-color)',
							backgroundColor: props.readOnly
								? 'var(--epods--dropdown-multi-tag-readonly-bg-color)'
								: $disabled
								? 'var(--epods--dropdown-multi-tag-disabled-bg-color)'
								: 'var(--epods--dropdown-multi-tag-bg-color)',
							display: props.preset == 'multi' ? 'none' : 'inherit',
							marginTop: '0',
							marginBottom: '0',
							marginLeft: '0',
							':focus': {
								boxShadow: '0 0 0 0.2rem var(--epods--color-border-focus)',
							},
							height: props.size === 'mini' || props.size === 'compact' ? '2rem' : '2.2rem', //'var(--epods--dropdown-multi-tag-height)',
						};
					},
				},
				Action: {
					style: ({ $theme, $disabled }: any) => {
						return {
							display: $disabled ? 'none' : 'inherit',
							borderBottomLeftRadius: '0',
							borderBottomRightRadius: 'calc(var(--epods--dropdown-multi-tag-border-radius) - 0.1rem)',
							borderTopRightRadius: 'calc(var(--epods--dropdown-multi-tag-border-radius) - 0.1rem)',
							borderTopLeftRadius: '0',
							paddingRight: '0.8rem',
							paddingLeft: '0.3rem',
							marginLeft: '0.2rem',
							color: 'var(--epods--dropdown-multi-tag-color)',
							':hover': {
								backgroundColor: props.readOnly
									? 'inherit'
									: 'var(--epods--dropdown-multi-tag-bg-color-hover)',
							},
							':active': {
								backgroundColor: props.readOnly
									? 'inherit'
									: 'var(--epods--dropdown-multi-tag-bg-color-active)',
							},
							':selected': {
								backgroundColor: props.readOnly
									? 'inherit'
									: 'var(--epods--dropdown-multi-tag-bg-color-selected)',
							},
							':focus': {
								backgroundColor: props.readOnly
									? 'inherit'
									: 'var(--epods--dropdown-multi-tag-bg-color-focus)',
							},
							height: '2rem',
							[$theme.mediaQuery.large]: {
								height: '2.2rem',
							},
						};
					},
				},
				Text: {
					style: {
						fontFamily: 'var(--epods--font-base)',
						lineHeight: '2.5rem',
						paddingLeft: '0.8rem',
						fontSize: _fontSize,
					},
				},
				ActionIcon: {
					component: () => (
						<MIcon
							icon="clear"
							size={props.size === 'mini' ? '1.5rem' : props.size === 'compact' ? '1.6rem' : 'small'}
							color="var(--epods--dropdrown-text-color)"
						/>
					),
				},
			},
		},
	};
};

/**
 * CONFIGURATION FOR THE MULTI WITH BAGDE: FROM PRESETS
 */
export const multiSumaryDropdown = (props: any, css: any) => {
	if (props.preset === 'multi') {
		return {
			component: (_props: any) => {
				return (
					<div
						className={css({
							display: 'flex',
							justifyContent: 'space-between',
							flex: '1',
							...inputSizesStyle(props),
						})}
					>
						{props.value?.length > 0 && (
							<span className={css({ color: 'var(--epods--dropdrown-text-color)' })}>
								{props.textMultiSummary}
							</span>
						)}
						{props.value?.length === 0 && (
							<span className={css({ color: 'var(--epods--placeholder-color)' })}>
								{props.placeholder}
							</span>
						)}
						{props.preset === 'multi' && (
							<div>
								<Badge className="ml-xs" theme="grey">
									{props.value?.length ? props.value?.length : 0}
								</Badge>
							</div>
						)}
						{_props?.children}
					</div>
				);
			},
		};
	}
	return {};
};
