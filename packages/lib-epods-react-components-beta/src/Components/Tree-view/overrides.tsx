import { treeLabelStyles, treeIconStyles } from './styles';

export const overrides = (props: any, dataEpoAttr: any, trayNavigation: any) => {
    return {
        Root: {
            props: {
                ...{
                    'data-epo': dataEpoAttr,
                    className: props.spacing,
                },
            },
        },
        IconContainer: {
            style: () => {
                return {
                    ...treeIconStyles(),
                };
            },
        },
        TreeLabel: {
            style: ({ $isSelected }: any) => {
                return {
                    ...treeLabelStyles($isSelected, trayNavigation),
                };
            },
        },
    }
}