import {
	TextareaBaseStyle,
	TextareaBaseFontStyle,
	TextareaEpoCustoms,
	TextareaDisabledInputStyles,
	TextareaInputResizable,
	TextareaSpacing,
} from './styles';

export const overrides = (props: any, dataProps: any, dataAria: any, disabled: any) => {
    return {
        Input: {
            props: {
                ...dataProps,
                ...dataAria,
                tabIndex: props.tabIndex || 0,
                readonly: props.readonly ? 'readonly' : false,
            },
            style: ({ $theme, $disabled }: any) => {
                return {
                    // Colors and status
                    ...TextareaInputResizable(props),
                    ...TextareaBaseFontStyle($theme) as any,
                    ...TextareaDisabledInputStyles($theme, $disabled || disabled),
                    // Spacing and sizes
                    ...TextareaSpacing($theme),
                };
            },
        },
        InputContainer: {
            props: {
                className: props.className || props.spacing,
                'data-epo': 'epo-textarea',
                key: props.key,
                ref: props.ref,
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
    }
}