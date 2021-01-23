import { pBarCustomBar, pBarLabelStyle, pBarLabelStyleCustom, barProgressStyle } from './styles';

export const overrides = (props: any) => {
    return {
        Root: {
            props: { className: props.spacing },
        },
        BarProgress: {
            style: () => {
                if (props.barType === 'thick') {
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
        Bar: props.barType === 'thick' && {
            style: pBarCustomBar,
        },
        Label: {
            style: props.barType === 'thick' ? pBarLabelStyleCustom : pBarLabelStyle,
        },
    }
}