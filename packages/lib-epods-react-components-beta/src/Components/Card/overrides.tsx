import React from 'react';
import { Icon } from '../Icon';
import { EpoCardGeneralStyles } from './styles';

export const overrides = (props: any, dataProps: any) => {

    const EpoCardTitle = () => {
        return (
            <div
                style={{
                    paddingBottom: 'var(--epods--space-inset-m)',
                    borderBottom: 'solid 1px #d8d8d8',
                    display: 'flex',
                }}
            >
                <span
                    style={{
                        alignItems: 'center',
                        display: 'flex',
                    }}
                >
                    {props.icon && <Icon icon={props.icon} for="button" />}
                </span>
                {props.title && (
                    <h3 style={EpoCardGeneralStyles.cardHeaderTitleStyle(props.icon)}>{props.title}</h3>
                )}
            </div>
        );
    };

    return {
        Contents: {
            style: { //TODO: move to styles.tsx
                marginTop: '0 !important',
                marginBottom: '0 !important',
                marginLeft: '0 !important',
                marginRight: '0 !important',
                paddingTop: '0 !important',
                paddingBottom: '0 !important',
                paddingLeft: '0 !important',
                paddingRight: '0 !important',
            },
        },
        Root: {
            style: EpoCardGeneralStyles.cardRootStyle(props),
            props: {
                id: props.id,
                ...dataProps,
                className: props.spacing,
            },
        },
        Body: {
            style: { //TODO: move to styles.tsx
                marginTop: '0 !important',
                marginBottom: '0 !important',
                marginLeft: '0 !important',
                marginRight: '0 !important',
                paddingTop: '0 !important',
                paddingBottom: '0 !important',
                paddingLeft: '0 !important',
                paddingRight: '0 !important',
            },
        },
        Action: {
            style: { //TODO: move to styles.tsx
                marginTop: '0 !important',
                marginBottom: '0 !important',
                marginLeft: '0 !important',
                marginRight: '0 !important',
                paddingTop: '0 !important',
                paddingBottom: '0 !important',
                paddingLeft: '0 !important',
                paddingRight: '0 !important',
            },
        },
        Title: {
            style: { display: 'none' },
            component: EpoCardTitle,
        },
    }
}