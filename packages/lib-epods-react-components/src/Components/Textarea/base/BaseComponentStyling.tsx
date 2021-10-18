import { getBaseCustomProps, getFormCustomProps } from '../../../Utilities/types/SharedProps';
import { getHTMLAttributes } from '../../../Utilities/utils/Funtions/data-aria-attrs';
import {
	TextareaBaseStyle,
	TextareaBaseFontStyle,
	TextareaEpoCustoms,
	TextareaDisabledInputStyles,
	TextareaInputResizable,
	TextareaSpacing,
} from '../styles';
import * as meta from '../../../meta-data.json';

export const BaseComponentStyling = (props: any) => {
	const HTMLAttrs = getHTMLAttributes(props);
	const { autoFocus, onFocus, inputRef, children, resizable, error, positive, disabled, ...rest } = HTMLAttrs.rest;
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
					...TextareaInputResizable(props),
					...(TextareaBaseFontStyle($theme) as any),
					...TextareaDisabledInputStyles($theme, $disabled || disabled),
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
					...TextareaBaseFontStyle($theme),
					...TextareaBaseStyle($theme, props, $isFocused),
					...TextareaEpoCustoms($theme, $isFocused, $error, $positive, props),
				};
			},
		},
	};
};
