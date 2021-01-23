import {
	stepStyle,
	stepTitleStyle,
	stepInnerStyle,
	stepCurrentStyle,
	stepContentStyle,
} from '../progress-steps/styles';

export const overrides = (props: any) => {
    return {
        Root: {
            style: stepStyle,
        },
        Title: {
            style: props.isActive ? stepCurrentStyle : stepTitleStyle,
        },
        InnerIcon: {
            style: stepInnerStyle,
        },
        Description: {
            style: stepContentStyle,
        },
    }
}