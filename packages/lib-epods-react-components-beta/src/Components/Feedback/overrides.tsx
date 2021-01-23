import {
	snackbarBaseStyle,
	snackbarCloseStyle
} from './styles';

export const overrides = (props: any) => {
    return {
        Body: {
            style: ({ $theme }: any) => {
                return {
                    ...snackbarBaseStyle(props.kind, $theme),
                };
            },
            props: {
                'data-epo': 'epo-feedback',
            },
        },
        CloseIcon: {
            style: snackbarCloseStyle,
        },
        InnerContainer: {
            style: () => {
                return {
                    overflow: 'hidden',
                };
            },
        },
    }
}