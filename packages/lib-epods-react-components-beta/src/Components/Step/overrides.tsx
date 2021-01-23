import { stepStyle, stepTitleStyle, stepCurrentStyle } from '../progress-steps/styles';

export const overrides = (props: any) => {
    return {
        Root: {
            style: stepStyle,
        },
        Title: {
            style: props.isActive ? stepTitleStyle : stepCurrentStyle,
        },
    }
}