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
import { useStyletron } from '../../Themes';
import ClearIcon from '@material-ui/icons/Clear';
import { focusRing } from '../../Themes/base/focusRing';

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
	readOnly: any,
) => {
	const focusCrtl = $isFocused
		? {
				backgroundColor: 'var(--epods--dropdown-background-focus-color)',
				boxShadow: '0 0 0 0.2rem var(--epods--color-focus)',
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
// dropdownPaddingComboStyles
export const valueContainerPaddingStyles = ($theme: any, props: IDummyProps) => {
	const _simpleSmall = {
		minHeight: 'calc(var(--epods--dropdown-height-small) - 0.2rem)',
		paddingTop:
			props.preset == 'multi-tags'
				? 'calc((var(--epods--dropdown-height-small) - var(--epods--dropdown-multi-tag-height) - (2 * var(--epods--dropdown-multi-tag-margin-v-small)) - 0.2rem) / 2)'
				: 'calc((var(--epods--dropdown-height-small) - var(--epods--dropdown-input-size-small) - 0.2rem) / 2)',
		paddingBottom:
			props.preset == 'multi-tags'
				? 'calc((var(--epods--dropdown-height-small) - var(--epods--dropdown-multi-tag-height) - (2 * var(--epods--dropdown-multi-tag-margin-v-small)) - 0.2rem) / 2)'
				: 'calc((var(--epods--dropdown-height-small) - var(--epods--dropdown-input-size-small) - 0.2rem) / 2)',
		paddingLeft:
			props.type == 'search'
				? 'var(--epods--dropdown-padding-left-icon)'
				: 'var(--epods--dropdown-padding-sides)',
	};
	const _simpleDefault = {
		minHeight: 'calc(var(--epods--dropdown-height-default) - 0.2rem)',
		paddingTop:
			props.preset == 'multi-tags'
				? 'calc((var(--epods--dropdown-height-default) - var(--epods--dropdown-multi-tag-height) - (2 * var(--epods--dropdown-multi-tag-margin-v-default)) - 0.2rem) / 2)'
				: 'calc((var(--epods--dropdown-height-default) - var(--epods--dropdown-input-size-default) - 0.2rem) / 2)',
		paddingBottom:
			props.preset == 'multi-tags'
				? 'calc((var(--epods--dropdown-height-default) - var(--epods--dropdown-multi-tag-height) - (2 * var(--epods--dropdown-multi-tag-margin-v-default)) - 0.2rem) / 2)'
				: 'calc((var(--epods--dropdown-height-default) - var(--epods--dropdown-input-size-default) - 0.2rem) / 2)',
		paddingLeft:
			props.type == 'search'
				? 'var(--epods--dropdown-padding-left-icon)'
				: 'var(--epods--dropdown-padding-sides)',
	};
	const _simpleLarge = {
		minHeight: 'calc(var(--epods--dropdown-height-large) - 0.2rem)',
		paddingTop:
			props.preset == 'multi-tags'
				? 'calc((var(--epods--dropdown-height-large) - var(--epods--dropdown-multi-tag-height) - (2 * var(--epods--dropdown-multi-tag-margin-v-large)) - 0.2rem) / 2)'
				: 'calc((var(--epods--dropdown-height-large) - var(--epods--dropdown-input-size-large) - 0.2rem) / 2)',
		paddingBottom:
			props.preset == 'multi-tags'
				? 'calc((var(--epods--dropdown-height-large) - var(--epods--dropdown-multi-tag-height) - (2 * var(--epods--dropdown-multi-tag-margin-v-large)) - 0.2rem) / 2)'
				: 'calc((var(--epods--dropdown-height-large) - var(--epods--dropdown-input-size-large) - 0.2rem) / 2)',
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
			...props.IconsContainerStyle,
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
		boxShadow: '0rem 0rem 1rem rgba(0, 0, 0, 0.25)',
		...borderRadius('var(--epods--dropdrown-border-radius)'),
		backgroundColor: 'white',
		overflow: 'hidden',
		...paddingSize(
			'var(--epods--dropdown-popover-padding-v)',
			'var(--epods--dropdown-popover-padding-h)',
			'calc(var(--epods--dropdown-popover-padding-v) - 0.5rem)',
			'var(--epods--dropdown-popover-padding-h)',
		),
	};
};

export const optionContentStyle = ($theme: any, $selected: any, $isHighlighted: any, props: any) => {
	return {
		...marginSize('0', '0', '0.5remrem', '0'),
		...paddingSize(
			'var(--epods--dropdown-popover-option-padding-v)',
			'var(--epods--dropdown-popover-option-padding-h)',
			'var(--epods--dropdown-popover-option-padding-v)',
			'var(--epods--dropdown-popover-option-padding-h)',
		),
		fontWeight: '400',
		color: 'var(--epods--dropdrown-text-color)',
		...borderWidth('0.1rem'),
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
 const CloseIcon = ({ color, ...args }: any) => {
	const [css, theme]: any = useStyletron();
	return (

		<ClearIcon
			{...args}
			onKeyPress={args.onClick}
			role="button"
			tabIndex={0}
			style={{
				color: color,
				fill: color,
				fontSize:"1.6rem",
				cursor: 'pointer',
				':focus': focusRing,width: "2.0rem",
				height: "2.0rem",
			}}
		/>
	);
};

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
	const tagBg = props.readOnly
		? 'var(--epods--dropdown-multi-tag-readonly-bg-color)'
		: 'var(--epods--dropdown-multi-tag-bg-color)';
	return {
		props: {
			overrides: {
				Root: {
					style: ({ $theme, $disabled }: any) => {
						return {
							paddingRight: $disabled ? '0.8rem' : '0',
							paddingLeft: '0.8remremrem',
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
								boxShadow: '0 0 0 0.2rem var(--epods--color-focus)',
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
							['@media screen and (min-width: 1921px)']: {
								height: '2.2rem',
							},
						};
					},
				},
				Text: {
					style: {
						fontFamily: 'var(--epods--font-secondary)',
						fontSize: 'var(--epods--dropdrown-text-size)',
						lineHeight: '2.5rem',
						paddingLeft: '0.8rem'
					},
				},
				ActionIcon: {
					component: () => <CloseIcon color="var(--epods--dropdrown-text-color)" />,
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
