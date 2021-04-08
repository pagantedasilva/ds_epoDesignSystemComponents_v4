import React from 'react';
import { isPropertySignature } from 'typescript';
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
		fontFamily: 'var(--epods--font-secondary)',
		color: 'var(--epods--dropdrown-text-color)',
	};
};

export const dropdownStatusStyle = (
	$error: boolean,
	$positive: boolean,
	$isFocused: boolean,
	$disabled: boolean,
	$theme: any,
	readonly: any,
) => {
	const focusCrtl = $isFocused
		? {
				backgroundColor: 'var(--epods--dropdown-background-focus-color)',
				boxShadow: '0 0 0 2px var(--epods--color-focus)',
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

	const readonlyCtrl = readonly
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

/**
 * SPACING
 */
export const inputSizesStyle = (props: any) => {
	if (props.size == 'compact') {
		return {
			lineHeight: 'var(--epods--dropdown-input-size-small)',
			height: 'var(--epods--dropdown-input-size-small)',
		};
	}
	if (props.size == 'large') {
		return {
			lineHeight: 'var(--epods--dropdown-input-size-large)',
			height: 'var(--epods--dropdown-input-size-large)',
		};
	}
	return {
		lineHeight: 'var(--epods--dropdown-input-size-default)',
		height: 'var(--epods--dropdown-input-size-default)',
	};
};

export const inputPresetMultiStyle = (props: any) => {
	let hideInput = {};
	if (props.preset == 'multi' || props.preset == 'multi-tags') {
		hideInput = {
			height: '0px',
			width: '0px',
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
// dropdownPaddingComboStyles
export const valueContainerPaddingStyles = ($theme: any, props: IDummyProps) => {
	const _simpleSmall = {
		minHeight: 'calc(var(--epods--dropdown-height-small) - 2px)',
		paddingTop:
			props.preset == 'multi-tags'
				? 'calc((var(--epods--dropdown-height-small) - var(--epods--dropdown-multi-tag-height) - (2 * var(--epods--dropdown-multi-tag-margin-v-small)) - 2px) / 2)'
				: 'calc((var(--epods--dropdown-height-small) - var(--epods--dropdown-input-size-small) - 2px) / 2)',
		paddingBottom:
			props.preset == 'multi-tags'
				? 'calc((var(--epods--dropdown-height-small) - var(--epods--dropdown-multi-tag-height) - (2 * var(--epods--dropdown-multi-tag-margin-v-small)) - 2px) / 2)'
				: 'calc((var(--epods--dropdown-height-small) - var(--epods--dropdown-input-size-small) - 2px) / 2)',
		paddingLeft:
			props.type == 'search'
				? 'var(--epods--dropdown-padding-left-icon)'
				: 'var(--epods--dropdown-padding-sides)',
	};
	const _simpleDefault = {
		minHeight: 'calc(var(--epods--dropdown-height-default) - 2px)',
		paddingTop:
			props.preset == 'multi-tags'
				? 'calc((var(--epods--dropdown-height-default) - var(--epods--dropdown-multi-tag-height) - (2 * var(--epods--dropdown-multi-tag-margin-v-default)) - 2px) / 2)'
				: 'calc((var(--epods--dropdown-height-default) - var(--epods--dropdown-input-size-default) - 2px) / 2)',
		paddingBottom:
			props.preset == 'multi-tags'
				? 'calc((var(--epods--dropdown-height-default) - var(--epods--dropdown-multi-tag-height) - (2 * var(--epods--dropdown-multi-tag-margin-v-default)) - 2px) / 2)'
				: 'calc((var(--epods--dropdown-height-default) - var(--epods--dropdown-input-size-default) - 2px) / 2)',
		paddingLeft:
			props.type == 'search'
				? 'var(--epods--dropdown-padding-left-icon)'
				: 'var(--epods--dropdown-padding-sides)',
	};
	const _simpleLarge = {
		minHeight: 'calc(var(--epods--dropdown-height-large) - 2px)',
		paddingTop:
			props.preset == 'multi-tags'
				? 'calc((var(--epods--dropdown-height-large) - var(--epods--dropdown-multi-tag-height) - (2 * var(--epods--dropdown-multi-tag-margin-v-large)) - 2px) / 2)'
				: 'calc((var(--epods--dropdown-height-large) - var(--epods--dropdown-input-size-large) - 2px) / 2)',
		paddingBottom:
			props.preset == 'multi-tags'
				? 'calc((var(--epods--dropdown-height-large) - var(--epods--dropdown-multi-tag-height) - (2 * var(--epods--dropdown-multi-tag-margin-v-large)) - 2px) / 2)'
				: 'calc((var(--epods--dropdown-height-large) - var(--epods--dropdown-input-size-large) - 2px) / 2)',
		paddingLeft:
			props.type == 'search'
				? 'var(--epods--dropdown-padding-left-icon)'
				: 'var(--epods--dropdown-padding-sides)',
	};

	return props.size === 'compact' ? _simpleSmall : props.size === 'large' ? _simpleLarge : _simpleDefault;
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
        fontSize: '18px',
        ...props.IconsContainerStyle,
      },
    };
  }
  return { ...props.IconsContainerStyle };
};

/**
 * DROPDOWN
 */
export const popOverBodyStyle = () => {
	return {
		zIndex: 100,
		boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.25)',
		...borderRadius('var(--epods--dropdrown-border-radius)'),
		backgroundColor: 'white',
		overflow: 'hidden',
		...paddingSize(
			'var(--epods--dropdown-popover-padding-v)',
			'var(--epods--dropdown-popover-padding-h)',
			'calc(var(--epods--dropdown-popover-padding-v) - 5px)',
			'var(--epods--dropdown-popover-padding-h)',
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
		fontWeight: '400',
		color: 'var(--epods--dropdrown-text-color)',
		...borderWidth('1px'),
		...borderStyle('solid'),
		...borderColor($isHighlighted ? 'var(--epods--color-focus)' : 'transparent'),
		backgroundColor: $selected && props.preset != 'multi' ? 'var(--epods--color-blue-50)' : 'transparent',
		':hover': {
			...borderColor('var(--epods--dropdown-popover-option-border-color-hover)'),
		},
		...borderRadius('var(--epods--dropdrown-border-radius)'),
	};
};

/**
 * TAGS OVERRIDES
 */

export const tagOverrideDropdown = (props: any) => {
	const tagBorderColor = (disabled: boolean) => {
		if (props.readonly) {
			return borderColor('var(--epods--dropdown-multi-tag-readonly-border-color)');
		}
		if (disabled) {
			return borderColor('var(--epods--dropdown-multi-tag-disabled-border-color)');
		}
		return borderColor('var(--epods--dropdown-multi-tag-border-color)');
	};
	const tagBg = props.readonly
		? 'var(--epods--dropdown-multi-tag-readonly-bg-color)'
		: 'var(--epods--dropdown-multi-tag-bg-color)';
	return {
		props: {
			overrides: {
				Root: {
					style: ({ $theme, $disabled }: any) => {
						return {
							paddingRight: $disabled ? '8px' : '0',
							paddingLeft: '8px',
							...borderRadius('var(--epods--dropdown-multi-tag-border-radius)'),
							...borderWidth('1px'),
							...tagBorderColor($disabled),
							color: props.readonly
								? 'var(--epods--dropdown-multi-tag-color)'
								: $disabled
								? 'var(--epods--dropdown-multi-tag-disabled-color)'
								: 'var(--epods--dropdown-multi-tag-color)',
							backgroundColor: props.readonly
								? 'var(--epods--dropdown-multi-tag-readonly-bg-color)'
								: $disabled
								? 'var(--epods--dropdown-multi-tag-disabled-bg-color)'
								: 'var(--epods--dropdown-multi-tag-bg-color)',
							display: props.preset == 'multi' ? 'none' : 'inherit',
							marginTop:
								props.size == 'large'
									? 'var(--epods--dropdown-multi-tag-margin-v-large)'
									: props.size == 'compact'
									? 'var(--epods--dropdown-multi-tag-margin-v-small)'
									: 'var(--epods--dropdown-multi-tag-margin-v-default)',
							marginBottom:
								props.size == 'large'
									? 'var(--epods--dropdown-multi-tag-margin-v-large)'
									: props.size == 'compact'
									? 'var(--epods--dropdown-multi-tag-margin-v-small)'
									: 'var(--epods--dropdown-multi-tag-margin-v-default)',
							marginLeft: '0',
							':focus': {
								boxShadow: '0 0 0 2px var(--epods--color-focus)',
							},
							height: 'var(--epods--dropdown-multi-tag-height)',
						};
					},
				},
				Action: {
					style: ({ $theme, $disabled }: any) => {
						return {
							display: $disabled ? 'none' : 'inherit',
							borderBottomLeftRadius: '0',
							borderBottomRightRadius: 'calc(var(--epods--dropdown-multi-tag-border-radius) - 1px)',
							borderTopRightRadius: 'calc(var(--epods--dropdown-multi-tag-border-radius) - 1px)',
							borderTopLeftRadius: '0',
							paddingRight: '8px',
							paddingLeft: '3px',
							marginLeft: '2px',
							color: 'var(--epods--dropdown-multi-tag-color)',
							':hover': {
								backgroundColor: props.readonly
									? 'inherit'
									: 'var(--epods--dropdown-multi-tag-bg-color-hover)',
							},
							':active': {
								backgroundColor: props.readonly
									? 'inherit'
									: 'var(--epods--dropdown-multi-tag-bg-color-active)',
							},
							':selected': {
								backgroundColor: props.readonly
									? 'inherit'
									: 'var(--epods--dropdown-multi-tag-bg-color-selected)',
							},
							':focus': {
								backgroundColor: props.readonly
									? 'inherit'
									: 'var(--epods--dropdown-multi-tag-bg-color-focus)',
							},
							height: '20px',
							['@media screen and (min-width: 1921px)']: {
								height: '22px',
							},
						};
					},
				},
				Text: {
					style: {
						fontFamily: 'var(--epods--font-secondary)',
						fontSize: 'var(--epods--dropdrown-text-size)',
						lineHeight: 'var(--epods--line-height-25)',
					},
				},
				ActionIcon: {
					component: () => <MIcon icon="clear" size="18px" color="var(--epods--dropdrown-text-color)" />,
				},
			},
		},
	};
};

/**
 * CONFIGURATION FOR THE MULTI WITH BAGDE: FROM PRESETS
 */
export const multiSumaryDropdown = (props: any, css: any) => {
	if (props.preset == 'multi') {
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
								{props.textMultiSummary && props.textMultiSummary}
							</span>
						)}
						{props.value?.length == 0 && (
							<span className={css({ color: 'var(--epods--placeholder-color)' })}>
								{props.placeholder && props.placeholder}
							</span>
						)}
						{props.preset == 'multi' && (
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
