import React from 'react';
import { IDummyProps } from '../types';
import { focusRing } from '../../../Themes/base/focusRing';
import { getBaseCustomProps, getFormCustomProps } from '../../../Utilities/types/SharedProps';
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
} from '../styles';
import { CloseIcon } from '../../../Utilities/utils/Theming';
import * as meta from '../../../meta-data.json';

export const BaseComponentStyling = (props: IDummyProps = {}) => {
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
		warning = false,
		...rest
	} = props;
	delete rest['root-props'];
	delete rest['input-props'];

	return {
		Root: {
			style: ({ $theme, $isFocused, $error, $positive }: any) => {
				return {
					...InputBaseFontStyle($theme),
					...InputBaseStyle($theme, props, $isFocused),
					...InputEpoCustoms($theme, $isFocused, $error, $positive, warning, props),
				};
			},
			props: {
				...getBaseCustomProps(props),
				className: props.className,
				'data-epo': `epo-input-${meta.version}`,
				part: `epo-input-${meta.version}`,
				key: props.key,
			},
		},
		InputContainer: {
			style: () => {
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
				...rest,
				autoComplete: 'off',
				tabIndex: props.tabIndex || 0,
				name: props.name,
				readOnly: props.readOnly ? 'readonly' : false,
			},
		},
		ClearIcon: {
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
