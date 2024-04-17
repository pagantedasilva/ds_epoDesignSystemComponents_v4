import React from 'react';
import { styled } from '../../Themes';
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
import { StyleObject } from 'styletron-standard';

export const rootStyle = (): StyleObject => {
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
): StyleObject => {
	const focusCrtl = $isFocused
		? {
				backgroundColor: 'var(--epods--color-bg-input)',
				':focus-within': {
					...borderColor('transparent !important'),
					...focusRingNoGap,
				},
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
			...borderColor($disabled ? 'var(--epods--color-border-light)' : 'var(--epods--color-border-active)'),
		},
	};

	return {
		...{
			...borderRadius('var(--epods--border-radius)'),
			...borderWidth('var(--epods--border-width)'),
		},
		...defaultCrtl,
		...positiveCrtl,
		...readonlyCtrl,
		...focusCrtl,
		...errorCrtl,
	};
};

export const InputDefaultSize: StyleObject = {
	lineHeight: 'var(--epods--dropdown-input-size-default)',
	height: 'var(--epods--dropdown-input-size-default)',
};

/**
 * SPACING
 */
export const inputSizesStyle = (props): StyleObject => {
	const _size = props.size || 'default';
	return {
		fontSize: 'var(--epods--dropdown-' + _size + '-font-size)',
		fontFamily: 'var(--epods--font-base)',
		height: 'auto',
		color: 'var(--epods--color-text-primary)',
	};
};

export const inputPresetMultiStyle = (props): StyleObject => {
	let hideInput = {};
	if (props.preset === 'multi' || props.preset === 'multi-tags') {
		hideInput = {
			height: '0px',
			width: '0px',
			position: 'absolute',
		};
	}
	return hideInput;
};

// dropdownInputBadge
export const valueContainerInputBadge = (_props: IDummyProps): StyleObject => {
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

export const defaultPaddingContainerStyles: StyleObject = {
	minHeight: 'calc(var(--epods--dropdown-height-default) - 2px)',
	paddingTop: 'calc((var(--epods--dropdown-height-default) - var(--epods--dropdown-input-size-default) - 2px) / 2)',
	paddingBottom:
		'calc((var(--epods--dropdown-height-default) - var(--epods--dropdown-input-size-default) - 2px) / 2)',
	paddingLeft: 'var(--epods--dropdown-padding-sides)',
};

// dropdownPaddingComboStyles
export const valueContainerPaddingStyles = (props: IDummyProps): StyleObject => {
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
export const clearIconStyle = (): StyleObject => {
	return {
		position: 'relative',
		zIndex: 2,
		paddingRight: '18px', // Trick to hide the original icon
	};
};

/**
 * DROPDOWN
 */
export const popOverBodyStyle = (): StyleObject => {
	return {
		zIndex: 100,
		marginTop: 'var(--epods--space-inset-s)',
		boxShadow: 'var(--epods--box-shadow-third-bottom)',
		...borderRadius('var(--epods--border-radius)'),
		...borderStyle('solid'),
		...borderWidth('var(--epods--border-width)'),
		...borderColor('var(--epods--color-border-light)'),
		backgroundColor: 'var(--epods--color-bg-third-elevation)',
		overflow: 'hidden',
		...paddingSize(
			'var(--epods--dropdown-popover-padding-v)',
			'0',
			'calc(var(--epods--dropdown-popover-padding-v) - 5px)',
			'0',
		),
	} as StyleObject;
};

export const optionContentStyle = ($selected: boolean, $isHighlighted: boolean, props): React.CSSProperties => {
	const defaultFontSize = 'var(--epods--dropdown-default-font-size)';
	const defaultHeight = 'var(--epods--list-item-default-height)';
	const fontSizeMap = {
		compact: 'var(--epods--dropdown-compact-font-size)',
		large: 'var(--epods--dropdown-large-font-size)',
		mini: 'var(--epods--dropdown-mini-font-size)',
	};
	const heightMap = {
		large: 'var(--epods--list-item-large-height)',
		compact: 'var(--epods--list-item-compact-height)',
		mini: 'var(--epods--list-item-mini-height)',
	};

	return {
		...marginSize('0', '0', '5px', '0'),
		...paddingSize(
			'0',
			'var(--epods--dropdown-popover-option-padding-h)',
			'0',
			'var(--epods--dropdown-popover-option-padding-h)',
		),
		height: heightMap[props.size] || defaultHeight,
		display: 'flex',
		alignItems: 'center',
		fontFamily: $selected ? 'var(--epods--font-base-semibold)' : 'var(--epods--font-base)',
		fontWeight: '100',
		marginLeft: 'var(--epods--dropdown-popover-padding-h)',
		marginRight: 'var(--epods--dropdown-popover-padding-h)',
		fontSize: fontSizeMap[props.size] || defaultFontSize,
		color: 'var(--epods--color-text-primary)',
		...borderWidth('var(--epods--border-width)'),
		...borderStyle('solid'),
		...borderColor($isHighlighted ? 'var(--epods--color-border-active)' : 'transparent'),
		backgroundColor: $selected && props.preset != 'multi' ? 'var(--epods--color-bg-active)' : 'transparent',
		...borderRadius('var(--epods--border-radius)'),
		span: {
			fontFamily: 'inherit',
		},
	} as React.CSSProperties;
};

/**
 * TAGS OVERRIDES
 */

export const tagOverrideDropdown = (_props) => {
	const tagBorderColor = (disabled: boolean) => {
		if (_props.readOnly) {
			return borderColor('var(--epods--dropdown-multi-tag-readonly-border-color)');
		}
		if (disabled) {
			return borderColor('var(--epods--dropdown-multi-tag-disabled-border-color)');
		}
		return borderColor('var(--epods--dropdown-multi-tag-border-color)');
	};
	const fontSizeMap = {
		compact: 'var(--epods--tag-compact-font-size)',
		large: 'var(--epods--tag-default-font-size)',
		mini: 'var(--epods--tag-compact-font-size)',
	};

	const heightMap = {
		compact: 'var(--epods--tag-compact-height)',
		large: 'var(--epods--tag-default-height)',
		mini: 'var(--epods--tag-compact-height)',
	};

	const defaultFontSize = 'var(--epods--tag-default-font-size)';
	const defaultHeight = 'var(--epods--tag-default-height)';

	const _fontSize = fontSizeMap[_props.size] || defaultFontSize;
	const _height = heightMap[_props.size] || defaultHeight;

	return {
		props: {
			overrides: {
				Root: {
					props: {
						tabIndex: -1,
						role: 'presentation',
						'aria-label': 'tag',
						'data-epo': 'epo-dropdown-tag-override',
					},
					style: ({ $disabled }) => {
						return {
							paddingRight: $disabled ? '8px' : '0',
							paddingLeft: '8px',
							paddingTop: _props.size === 'mini' || _props.size === 'compact' ? '0' : '1px',
							paddingBottom: _props.size === 'mini' || _props.size === 'compact' ? '0' : '1px',
							...borderRadius('var(--epods--dropdown-multi-tag-border-radius)'),
							...borderWidth('1px'),
							...tagBorderColor($disabled),
							color: _props.readOnly
								? 'var(--epods--color-text-tag)'
								: $disabled
								  ? 'var(--epods--color-text-tag-disabled)'
								  : 'var(--epods--color-text-tag)',
							backgroundColor: _props.readOnly
								? 'var(--epods--color-bg-tag-indigo)'
								: $disabled
								  ? 'var(--epods--color-bg-tag-disabled)'
								  : 'var(--epods--color-bg-tag-indigo)',
							display: _props.preset == 'multi' ? 'none' : 'inherit',
							marginTop: '0',
							marginBottom: '0',
							marginLeft: '0',
							':focus': {
								...focusRing,
							},
							height: _height,
						};
					},
				},
				Action: {
					props: {
						tabIndex: 0,
						role: 'button',
						onKeyPress: (e) => {
							e.stopPropagation();
							e.target.click();
						},
						'aria-hidden': 'false',
						'aria-label': 'Remove',
					},
					style: ({ $disabled }) => {
						return {
							display: $disabled ? 'none' : 'inherit',
							borderBottomLeftRadius: '0',
							borderBottomRightRadius: 'calc(var(--epods--dropdown-multi-tag-border-radius) - 1px)',
							borderTopRightRadius: 'calc(var(--epods--dropdown-multi-tag-border-radius) - 1px)',
							borderTopLeftRadius: '0',
							paddingRight: '8px',
							paddingLeft: '3px',
							marginLeft: '2px',
							color: 'var(--epods--color-text-tag)',
							':hover': {
								backgroundColor: _props.readOnly
									? 'inherit'
									: 'var(--epods--color-bg-tag-indigo-hover)',
							},
							':active': {
								backgroundColor: _props.readOnly
									? 'inherit'
									: 'var(--epods--color-bg-tag-indigo-active)',
							},
							':selected': {
								backgroundColor: _props.readOnly
									? 'inherit'
									: 'var(--epods--color-bg-tag-indigo-active)',
							},
							':focus': {
								backgroundColor: _props.readOnly
									? 'inherit'
									: 'var(--epods--color-bg-tag-indigo-active)',
								...focusRing,
							},
							height: _height,
						};
					},
				},
				Text: {
					style: {
						fontFamily: 'var(--epods--font-base)',
						lineHeight:
							_props.size === 'mini' || _props.size === 'compact'
								? 'var(--epods--tag-compact-line-height)'
								: 'var(--epods--tag-default-line-height)',
						fontSize: _fontSize,
					},
				},
				ActionIcon: {
					component: () => (
						<MIcon
							icon="close"
							size={_props.size === 'mini' ? '15px' : _props.size === 'compact' ? '16px' : 'small'}
							color="var(--epods--color-text-primary)"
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
export const multiSumaryDropdown = (props, css) => {
	if (props.preset === 'multi') {
		return {
			component: (_props) => {
				const { children, ...restProps } = _props;
				return (
					<div
						data-epo="epo-dropdown-multi-summary"
						className={css({
							display: 'flex',
							justifyContent: 'space-between',
							flex: '1',
							...inputSizesStyle(props),
						})}
						onClick={(e: any) => {
							return true;
						}}
					>
						{props.value?.length > 0 && (
							<span className={css({ color: 'var(--epods--color-text-primary)' })}>
								{props.textMultiSummary}
							</span>
						)}
						{props.value?.length === 0 && (
							<span className={css({ color: 'var(--epods--color-text-disabled)' })}>
								{props.placeholder}
							</span>
						)}
						{props.preset === 'multi' && (
							<div>
								<Badge className="ml-xs" theme="grey" size={props.size}>
									{props.value?.length ? props.value?.length : 0}
								</Badge>
							</div>
						)}
						{children}
					</div>
				);
			},
		};
	}
	return {};
};

export const OptionLabel = styled('span', () => {
	return {
		fontFamily: 'inherit',
		flex: '1 1 auto',
		whiteSpace: 'nowrap',
		overflow: 'hidden',
		textOverflow: 'ellipsis',
	};
});
