import { focusRing } from '../../Themes/base/focusRing';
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

export const overrides = (props: any, dataProps: any, dataAria: any) => {
    return {
        Root: {
            style: ({ $theme, $isFocused, $error, $positive }: any) => {
                return {
                    ...InputBaseFontStyle($theme),
                    ...InputBaseStyle($theme, props, $isFocused),
                    ...InputEpoCustoms($theme, $isFocused, $error, $positive, props),
                };
            },
            props: {
                ...{
                    className: props.className,
                    'data-epo': 'epo-input',
                    key: props.key,
                    ref: props.ref,
                },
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
                ...dataProps,
                ...dataAria,
                tabIndex: props.tabIndex || 0,
                name: props.name,
                readonly: props.readonly ? 'readonly' : false,
            },
        },
        ClearIcon: {
            style: () => {
                return {
                    position: 'relative',
                    zIndex: 2,
                    paddingRight: '18px', // Trick to hide the original icon
                    ':focus': focusRing
                };
            },
        },
        MaskToggleButton: {
            style: () => {

                return {
                    ':focus': focusRing
                }
            }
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
    }
}