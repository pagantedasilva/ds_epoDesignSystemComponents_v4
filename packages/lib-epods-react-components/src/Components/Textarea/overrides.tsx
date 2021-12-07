import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import {
	TextareaBaseStyle,
	TextareaBaseFontStyle,
	TextareaEpoCustoms,
	TextareaDisabledInputStyles,
	TextareaInputResizable,
	TextareaSpacing,
} from './styles'; 
import * as meta from '../../meta-data.json';

export const overrides = (props: any, disabled: any) => {
	const HTMLAttrs = getHTMLAttributes(props);
	const { autoFocus, onFocus, onBlur, inputRef, children, resizable, error, positive, ...rest } = HTMLAttrs.rest;
	return {
		Input: {
			props: {
				...getFormCustomProps(props),
				...HTMLAttrs.ariaProps,
				...rest,
				name: props.name,
				readOnly: props.readOnly || disabled ? 'readonly' : undefined,
				disabled: false,
				'aria-disabled': props.disabled || props['aria-disabled'],
			},
			style: ({ $theme, $disabled }: any) => {
				return {
					// Colors and status
					...TextareaInputResizable(props),
					...(TextareaBaseFontStyle($theme, props) as any),
					...TextareaDisabledInputStyles($theme, $disabled || disabled),
					// Spacing and sizes
					...TextareaSpacing($theme, props),
				};
			},
		},
		InputContainer: {
			props: {
				...getBaseCustomProps(props),
				...HTMLAttrs.dataProps,
				className: props.className,
				'data-epo': `epo-textarea-${meta.version}`,
				part: `epo-textarea-${meta.version}`,
				key: props.key,
				tabIndex: props.tabIndex || 0,  // TODO: review if needed
			},
			style: ({ $theme, $isFocused, $error, $positive }: any) => {
				return {
					// Colors and status
					...TextareaBaseFontStyle($theme, props),
					...TextareaBaseStyle($theme, props, $isFocused),
					...TextareaEpoCustoms($theme, $isFocused, $error, $positive, props),
				};
			},
		},
	};
};
