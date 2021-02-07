import { pBarCustomBar, pBarLabelStyle, pBarLabelStyleCustom, barProgressStyle } from './styles';

export const overrides = (props: any) => {
    return {
        Root: {
            props: { className: props.spacing },
        },
        BarProgress: {
            style: () => {
                if (props.size === 'large') {
                    return {
                        ...barProgressStyle(props.value),
                    };
                } else if (props.barcolor) {
                    return {
                        backgroundColor: props.barcolor,
                    };
                } else {
                    return {
                        backgroundColor: 'var(--epods--color-primary)',
                    };
                }
            },
        },
        Bar: props.size === 'large' && {
            style: pBarCustomBar,
        },
        Label: {
            style: props.size === 'large' ? pBarLabelStyleCustom : pBarLabelStyle,
        },
    }
}