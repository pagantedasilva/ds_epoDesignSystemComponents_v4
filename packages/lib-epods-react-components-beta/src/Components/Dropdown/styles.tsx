import React from 'react';
import { isPropertySignature } from 'typescript';
import { Badge } from '../Badge';
import { IDummyProps } from './types';

export const rootStyle = () => {
	return {
		fontSize: 'var(--epods--font-size-p)',
		fontFamily: 'var(--epods--font-secondary)',
		color: '#0B0C0C'// grey 950
	}
}

/** 
 * BORDES AND COLORS 
 */
const addBorderColor = (color: string) => {
	return {
		borderTopColor: color,
		borderBottomColor: color,
		borderLeftColor: color,
		borderRightColor: color,
	}
}
export const dropdownStatusStyle = ($error: boolean, $positive: boolean, $isFocused: boolean, $disabled: boolean, $theme: any, readonly: any) => {
	const focusCrtl = $isFocused ? {
			backgroundColor: 'var(--epods--color-white)',
			boxShadow: '0 0 0 2px var(--epods--color-focus)',
		} : {};

	const errorCrtl = $error ? {
			backgroundColor: 'var(--epods--color-deeporange-50)',
			...addBorderColor('var(--epods--color-signal-error)'),
		} : {};

	const positiveCrtl = $positive ? {
			backgroundColor: 'var(--epods--color-lightgreen-50)',
			...addBorderColor('var(--epods--color-signal-success)'),
		} : {};

	const readonlyCtrl = readonly ? {
		backgroundColor: 'var(--epods--color-bluegrey-50)',
		...addBorderColor('var(--epods--color-bluegrey-100)'),
	}: {}

	const defaultCrtl =  {
		backgroundColor: 'var(--epods--color-white)',
		...addBorderColor('#CBD0D6'),
		':hover': {			
			...addBorderColor($disabled ? '#CBD0D6' : 'var(--epods--color-bluegrey-800)'),
		}
	}

	return {
		...{
			borderTopRightRadius: '4px',
			borderBottomRightRadius: '4px',
			borderTopLeftRadius: '4px',
			borderBottomLeftRadius: '4px',
			borderBottomWidth: '1px',
			borderTopWidth: '1px',
			borderRightWidth: '1px',
			borderLeftWidth: '1px',
		},
		...defaultCrtl,
		...positiveCrtl,
		...errorCrtl,
		...readonlyCtrl,
		...focusCrtl
	}
};

/** 
 * SPACING 
 */
export const inputSizesStyle = (props: any) => {
	if (props.size == "compact") {
		return {
			lineHeight: "var(--epods--input-size-small-dropdown)", 
			height: "var(--epods--input-size-small-dropdown)"
		}
	}
	if (props.size == "large") {
		return {
			lineHeight: "var(--epods--input-size-large-dropdown)", 
			height: "var(--epods--input-size-large-dropdown)"
		}
	}
	return {
		lineHeight: "var(--epods--input-size-default-dropdown)", 
		height: "var(--epods--input-size-default-dropdown)"
	}
}

export const inputPresetMultiStyle = (props: any) => {
	let hideInput = {};
	if (props.preset == "multi" || props.preset == "multi-tags") {
		hideInput = {
			height: '0px',
			width: '0px',
			position: 'absolute'
		}
	}
	return hideInput;
}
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
	const iconDefault = {
		paddingTop: "1px",  // 4px - 1px from border
		paddingBottom: "1px",
		paddingLeft:"38px",
		[$theme.mediaQuery.large]: {
			paddingTop: "3px",  // 4px - 1px from border
			paddingBottom: "3px",
			paddingLeft:"38px"
		}
	}
	const iconLarge = {
		paddingLeft:"42px",
		paddingTop: "1px",  // 4px - 1px from border
		paddingBottom: "1px",
		[$theme.mediaQuery.large]: {
			paddingTop: "3px",  // 4px - 1px from border
			paddingBottom: "3px",
			paddingLeft:"42px"
		}
	}
	const simpleDefault = {
		paddingTop: "1px",  // 4px - 1px from border
		paddingBottom: "1px",
		paddingLeft:"8px",
		[$theme.mediaQuery.large]: {
			paddingTop: "3px",  // 4px - 1px from border
			paddingBottom: "3px",
			paddingLeft:"9px"
		}
	}
	const simpleDefaultSmall = {
		paddingTop: props.preset=="multi-tags" ? "0px" : "1px",  // 4px - 1px from border
		paddingBottom: props.preset=="multi-tags" ? "0px" : "1px",
		paddingLeft:"8px",
		[$theme.mediaQuery.large]: {
			paddingTop: "3px",  // 4px - 1px from border
			paddingBottom: "3px",
			paddingLeft:"9px"
		}
	}

	return props.size === 'compact'
			? props.type == 'search' ? iconDefault : simpleDefaultSmall
		: props.size === 'large'
			? props.type == 'search' ? iconLarge : simpleDefault
		: props.type == 'search' ? iconDefault : simpleDefault
};

/** 
 * CLOSE ICON
 */
export const clearIconStyle = () => {
	return {
		position: 'relative',
		zIndex: 2,
		paddingRight: '18px', // Trick to hide the original icon
	}
}
export const closeIconStyle = (props: any) => {
	return {
		':before': {
			content:
				props.clearable && props.value && props.value?.length > 0
					? "'close' !important"
					: '',
			fontFamily: 'Material Icons',
			display: 'block',
			position: 'absolute',
			zIndex: 1,
			color: 'rgb(11, 12, 12)',
			fontSize: '18px',
		},
	};
}

/** 
 * DROPDOWN
 */
export const popOverBodyStyle = () => {
	return { 
		zIndex: 100,
		boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.25)",
		borderBottomRightRadius: "4px",
		borderBottomLeftRadius: "4px",
		borderTopRightRadius: "4px",
		borderTopLeftRadius: "4px",
		overflow: "hidden",
	}
}

export const dropdownOptionStyle = ($theme: any, $selected: boolean, $isHighlighted: boolean, props: IDummyProps) => {
	return {
		backgroundColor: $selected
			? props.preset == "multi"
				? 'var(--epods--color-white)'
				: 'var(--epods--color-blue-50)'
			: 'var(--epods--color-white)',
		color: '#0B0C0C',
		border: $isHighlighted ? (props.preset == "multi" ? '1px solid transparent' : '1px solid #37474F') : '1px solid transparent',
		borderRadius: '4px',
		paddingTop: $theme.dropdown.dropdownPaddingTopBottom,
		paddingBottom: $theme.dropdown.dropdownPaddingTopBottom,
		paddingRight: $theme.dropdown.dropdownPaddingLeft,
		paddingLeft: $theme.dropdown.dropdownPaddingLeft,
		marginTop: '0px',
		marginBottom: $theme.dropdown.dropdownPaddingTopBottom,
		marginRight: $theme.dropdown.dropdownPaddingTopBottom,
		marginLeft: $theme.dropdown.dropdownPaddingTopBottom,
	};
};

export const optionContentStyle = ($theme: any, $selected: any, $isHighlighted: any, props: any) => {
	return {
		...dropdownOptionStyle($theme, $selected, $isHighlighted, props),
		fontWeight: 'normal',
		fontFamily: 'var(--epods--font-secondary)',
		fontSize: $theme.dropdown.dropdownTextSize,
		lineHeight: '24px',
		marginTop: '0px',
		marginBottom: '4px',
		marginRight: '4px',
		marginLeft: '4px',
		':hover': {
			backgroundColor: $selected
				? props.multi
					? 'var(--epods--color-white)'
					: 'var(--epods--color-blue-50)'
				: 'var(--epods--color-white)',
		},
	}
}

export const zeroPaddingStyle = () => {
	return {
		paddingTop: '0',
		paddingBottom: '0',
		paddingLeft: '0',
		paddingRight: '0',
	};
};

/**
 * TAGS OVERRIDES 
 */ 
export const tagOverrideDropdown = (props: any) => {
	return {
		props: {
			overrides: {
				Root: {
					style: ({$theme}: any) => {
						return {							
							borderBottomLeftRadius: 'var(--epods--space-inset-strech-st)',
							borderBottomRightRadius: 'var(--epods--space-inset-strech-st)',
							borderTopRightRadius: 'var(--epods--space-inset-strech-st)',
							borderTopLeftRadius: 'var(--epods--space-inset-strech-st)',
							borderWidth: '1px',
							borderColor: '#37474F',
							color: '#37474F',
							backgroundColor: 'white',
							display: props.preset == "multi" ? 'none' : 'inherit',
							marginTop: props.size == "large" 
								? "7px" 
								: props.size == "compact"
									? '1px'
									: '3px',
							marginBottom: props.size == "large" 
								? "7px" 
								: props.size == "compact"
									? '1px'
									: '3px',
							[$theme.mediaQuery.large]: {
								height: '24px',
								marginTop: props.size == "large" 
									? "6px" 
									: props.size == "compact"
										? '0px'
										: '2px',
								marginBottom: props.size == "large" 
									? "6px" 
									: props.size == "compact"
										? '0px'
										: '2px',
							},
							marginLeft: '0',
							':focus': {
								boxShadow: '0 0 0 2px var(--epods--color-focus)'
							},
							height: '22px',
						}
					}
				},
				Action: {
					style: {
						borderBottomLeftRadius: '0',
						borderBottomRightRadius: 'calc(var(--epods--space-inset-strech-st) - 1px)',
						borderTopRightRadius: 'calc(var(--epods--space-inset-strech-st) - 1px)',
						borderTopLeftRadius: '0',
						paddingRight: '10px',
						color: '#37474F',
						':hover': {
							backgroundColor: '#F5F5F5',
						},
						':active': {
							backgroundColor: '#EEEEEE',
						},
						':selected': {
							backgroundColor: '#EEEEEE',
						},
						':focus': {
							backgroundColor: 'var(--epods-color-tag-default-active)',
						},
						height: '20px',
						["@media screen and (min-width: 1921px)"]: {
							height: '22px',
						}
					},
				},
				Text: {
					style: {
						fontFamily: 'var(--epods--font-secondary)',
						fontSize: 'var(--epods--font-size-p)',
						lineHeight: 'var(--epods--line-height-25)',
					},
				},
				ActionIcon: {
					style: {
						transform: 'scale(1.1)',
					},
				},
			},
		},
	};
};

/**
 * CONFIGURATION FOR THE MULTI WITH BAGDE: FROM PRESETS 
 */
export const multiSumaryDropdown = (props: any, css: any) => {
	if (props.preset == "multi") {
		return {
			component: (_props: any) => {
				return (
					<div className={css({display: 'flex', justifyContent: "space-between", flex: "1", ...inputSizesStyle(props)})}>
                        {props.value?.length > 0 &&
                            <span className={css({color: "#0B0C0C"})}>
                                {props.textMultiSummary && props.textMultiSummary}
                            </span>
                        }
                        {props.value?.length == 0 &&
                        <span className={css({color: "#9E9E9E"})}>
                            {props.placeholder && props.placeholder}
                        </span>
                        }
						{props.preset == "multi" && (
                            <> 
                                <div> <Badge theme="grey">{props.value?.length ? props.value?.length : 0} </Badge></div>
                            </>
                        )}
						{_props?.children}
					</div>
				);
			},
		};
	}
	return {};
};