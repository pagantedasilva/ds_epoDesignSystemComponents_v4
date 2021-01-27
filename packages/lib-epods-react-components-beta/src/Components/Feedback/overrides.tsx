import React from 'react';
import {
	snackbarBaseStyle,
	snackbarCloseStyle
} from './styles';
import { Delete } from 'baseui/icon';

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
            component: ({ onClick }: any) => (
                <span style={snackbarCloseStyle} role="button" onClick={onClick}>
                    <Delete color="var(--epods--color-grey-950)" />
                </span>
            ),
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