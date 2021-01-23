import { buttonBaseStyle, buttonSizes, buttonKinds, shapes, buttonIconKinds, ButtonText } from './styles';

export const overrides = (props: any, newProps: any, dataProps: any, dataAria: any, childrenText: any) => {
    return {
					
        BaseButton: {
            style: ({ isSelected }: any) => {
                return {
                    ...buttonBaseStyle(props),
                    ...buttonSizes(newProps, props, childrenText),
                    ...buttonKinds(newProps, isSelected, props.navigationStyle),
                    ...shapes(props),
                    position: 'relative',
                };
            },
            props: {
                'data-epo': 'epo-buton',
                id: props.id,
                name: props.name,
                key: props.HtmlKey,
                ref: props.HtmlRef,
                role: props.role,
                type: props.type,
                className: props.spacing,		
                tabIndex: props.tabIndex,					
                ...dataProps,
                ...dataAria,
                'aria-checked': props.isSelected ? 'true' : 'false'
            },
        },
        LoadingSpinner: {
            style: () => {
                return {
                    width: 'var(--epods--font-size-p)',
                    height: 'var(--epods--font-size-p)',
                    borderRightColor: 'var(--epods--color-btn-link-disabled)',
                    borderBottomColor: 'var(--epods--color-btn-link-disabled)',
                    borderLeftColor: 'var(--epods--color-btn-link-disabled)',
                    borderTopColor: 'white',
                };
            },
        },
    }
}