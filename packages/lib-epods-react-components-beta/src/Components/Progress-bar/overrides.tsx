import { barLabelStyle, barProgressLargeStyle, barContainerStyle, barStyle } from './styles';

export const overrides = (props: any, HTMLAttrs: any) => {
    return {
        Root: {
            props: { 
                className: props.spacing + ' ' + props.className,
                ...HTMLAttrs.ariaProps,
                ...HTMLAttrs.dataProps,
            },
        },
        BarContainer: {
            style: ({$theme}: any) => {
                return {
                    ...barContainerStyle($theme)
                }
            }
        },
        BarProgress: {
            style: ({$theme}: any) => {
                const barColor = props.barcolor 
                    ? {backgroundColor: props.barcolor} 
                    : {backgroundColor: $theme.colors.primary}

                let barSize = (props.size == 'large') ? barProgressLargeStyle(props.value, $theme) : {}

                return {
                    ...barColor,
                    ...barSize
                }

            },
        },
        Bar: {
            style: ({$theme}: any) => {
                return {
                    ...barStyle(props, $theme),
                }
            }
        },
        Label: {
           style: ({$theme}: any) => {
                return {
                    ...barLabelStyle($theme)
                }
            },
        },
    }
}