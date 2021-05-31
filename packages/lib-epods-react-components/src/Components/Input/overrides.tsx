import { focusRing } from '../../Themes/base/focusRing';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import {
	InputEpoCustoms,
	InputBaseFontStyle,
	InputBaseStyle,
	IconBeforeInputStyles,
	InputDisabledStyle,
	ForceRemoveBorders,
	IconAfterInputStyles,
	InputSpacing,
	InputColorStyle,
} from './styles';
import { IDummyProps } from './types';

export const overrides = (props: IDummyProps, dataProps: any, dataAria: any, noDataAriaProps: any) => {
	const {
		clearOnEscape,
		autoComplete,
		autoFocus,
		inputRef,
		className,
		error,
		positive,
		iconBefore,
		type,
		clearable,
		...rest
	} = noDataAriaProps;
	delete rest['root-props'];
	delete rest['input-props'];

	return {
		Root: {
			style: ({ $theme, $isFocused, $error, $positive, $warning }: any) => {
				return {
					...InputBaseFontStyle($theme),
					...InputBaseStyle($theme, props, $isFocused),
					// Note: for some reason warning is not passed in this function
					// (maybe it comes from form control)
					...InputEpoCustoms($theme, $isFocused, $error, $positive, props.warning || false, props),
				};
			},
			props: {
				...getBaseCustomProps(props),
				...dataProps,
				className: props.className,
				'data-epo': 'epo-input',
				key: props.key,
			},
		},
		InputContainer: {
			style: ({ $theme }: any) => {
				return {
					...ForceRemoveBorders,
					backgroundColor: 'transparent',
				};
			},
		},
		Input: {
			style: ({ $theme }: any) => {
				return {
					...InputBaseFontStyle($theme),
					...InputSpacing($theme, props),
					...InputDisabledStyle($theme, props),
					...InputColorStyle($theme, props),
					backgroundColor: 'transparent',
				};
			},
			props: {
				...getFormCustomProps(props),
				...dataAria,
				...rest,
				tabIndex: props.tabIndex || 0,
				name: props.name,
				readOnly: props.readOnly ? 'readonly' : false,
			},
		},
		ClearIcon: {
			style: () => {
				return {
					position: 'relative',
					zIndex: 2,
					paddingRight: '18px', // Trick to hide the original icon
					':focus': focusRing,
				};
			},
		},
		MaskToggleButton: {
			style: () => {
				return {
					':focus': focusRing,
				};
			},
		},
		ClearIconContainer: {
			style: () => {
				return {
					paddingRight: props.iconAfter ? '0' : '12px', // Trick to hide the original icon
					':before': {
						content: "'close' !important",
						fontFamily: 'Material Icons',
						display: 'block',
						position: 'absolute',
						zIndex: 1,
						color: '#5E7C8F',
						fontSize: '18px',
					},
				};
			},
		},
		EndEnhancer: {
			style: ({ $theme }: any) => {
				return {
					//...inputBackStyle,
					...IconAfterInputStyles($theme),
					backgroundColor: 'transparent',
				};
			},
		},
		StartEnhancer: {
			style: ({ $theme }: any) => {
				return {
					//...inputBackStyle,
					...IconBeforeInputStyles($theme),
					backgroundColor: 'transparent',
				};
			},
		},
	};
};
