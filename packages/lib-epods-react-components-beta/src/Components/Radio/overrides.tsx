import { RadioCheckmark, RadioCheckmarkInner, RadioDescription, RadioInput, RadioLabel, RadioRoot } from './styles';

export const overrides = (props: any, dataProps: any, dataAria: any) => {
    return {
        Root: {
            style: ({ $theme }: any) => {
                return RadioRoot($theme);
            },
            props: {
                'data-epo': 'epo-radio',
				id: props.id,
				key: props.HtmlKey,
				ref: props.HtmlRef,
				title: props.HtmlTitle,
				className: props.className,
            },
        },
        Label: {
            style: ({ $theme, $disabled }: any) => {
                return RadioLabel($theme, $disabled, props);
            },
        },
        Input: {
            style: ({ $theme }: any) => {
                return RadioInput($theme, props);
            },
            props: {
                ...dataProps,
                ...dataAria,
                tabIndex: props.tabIndex || 0,
                role: props.role,
				name: props.name,
            },
        },
        Description: {
            style: ({ $theme }: any) => {
                return {
                    ...RadioDescription($theme),
                };
            },
            props: {
                'data-epo': 'epo-radio',
            },
        },
        RadioMarkOuter: {
            style: ({
                $theme,
                $isFocused,
                $isHovered,
                $isActive,
                $disabled,
                $checked,
                $isIndeterminate,
            }: any) => {
                return RadioCheckmark(
                    $theme,
                    $isFocused,
                    $isHovered,
                    $isActive,
                    $disabled,
                    $checked,
                    $isIndeterminate,
                    props,
                );
            },
        },
        RadioMarkInner: {
            style: ({ $theme, $disabled, $checked }: any) => {
                return {
                    ...RadioCheckmarkInner($theme, $disabled, $checked),
                };
            },
        },
    }
}