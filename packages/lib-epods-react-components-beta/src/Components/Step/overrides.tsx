import { stepStyle, stepTitleStyle, stepCurrentStyle } from '../Progress-steps/styles';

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