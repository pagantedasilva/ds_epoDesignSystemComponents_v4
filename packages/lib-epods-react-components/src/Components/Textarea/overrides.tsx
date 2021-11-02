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
				tabIndex: props.tabIndex || 0,
				readOnly: props.readOnly ? 'readonly' : undefined,
			},
			style: ({ $theme, $disabled }: any) => {
				return {
					// Colors and status
					...TextareaInputResizable(props),
					...(TextareaBaseFontStyle($theme) as any),
					...TextareaDisabledInputStyles($theme, $disabled || disabled),
					// Spacing and sizes
					...TextareaSpacing($theme),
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
				tabIndex: props.tabIndex || 0,
			},
			style: ({ $theme, $isFocused, $error, $positive }: any) => {
				return {
					// Colors and status
					...TextareaBaseFontStyle($theme),
					...TextareaBaseStyle($theme, props, $isFocused),
					...TextareaEpoCustoms($theme, $isFocused, $error, $positive, props),
				};
			},
		},
	};
};
