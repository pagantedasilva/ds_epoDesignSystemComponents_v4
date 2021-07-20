import React from 'react';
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
import { CloseIcon } from '../../Utilities/utils/Theming';
import * as meta from '../../meta-data.json';

export const overrides = (props: IDummyProps, dataProps: any, dataAria: any, noDataAriaProps: any) => {
	const {
		clearOnEscape,
		autoComplete,
		autoFocus,
		onFocus,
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
				'data-epo': `epo-input-${meta.version}`,
				part: `epo-input-${meta.version}`,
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
					color: 'var(--epods--color-text-primary)',
				};
			},
			props: {
				...getFormCustomProps(props),
				...dataAria,
				...rest,
				autoComplete: 'off',
				tabIndex: props.tabIndex || 0,
				name: props.name,
				readOnly: props.readOnly ? 'readonly' : false,
			},
		},
		ClearIcon: {
			style: () => {
				return {
					position: 'relative' as any,
					zIndex: 2,
					paddingRight: '1.8rem', // Trick to hide the original icon
					':focus': focusRing,
				};
			},
			component: ({
				$isFocused,
				$isFocusVisible,
				$disabled,
				$size,
				$error,
				$positive,
				$required,
				$adjoined,
				...args
			}: any) => <CloseIcon {...args} />,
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
					paddingRight: props.iconAfter ? '0' : '1.2rem', // Trick to hide the original icon
					':before': {
						content: "'close' !important",
						fontFamily: 'Material Icons',
						display: 'block',
						position: 'absolute' as any,
						zIndex: 1,
						//TODO: change hex colors for color palette variables
						color: 'var(--epods--color-text-primary)',
						fontSize: '1.8rem',
					},
				};
			},
		},
		EndEnhancer: {
			style: ({ $theme }: any) => {
				return {
					...IconAfterInputStyles($theme),
					backgroundColor: 'transparent',
				};
			},
		},
		StartEnhancer: {
			style: ({ $theme }: any) => {
				return {
					...IconBeforeInputStyles($theme),
					backgroundColor: 'transparent',
				};
			},
		},
	};
};
