import React from 'react';

import { Primary } from '@storybook/addon-docs/blocks';
import { playgroundStyles, PlaceholderComponent } from '../../../Utilities/utils/Storybook/Customs';

import { Notification, NotificationFooter, NotificationProps } from '..';

export default {
    title: 'Overlays/Notification/Behaviours/Autohide',
    component: Notification,
    parameters: {
        docs: {
            page: () => (
                <div className="docstable">
                    <style>{playgroundStyles}</style>
                    <Primary />
                </div>
            ),
            source: {
                type: 'code',
                code: `export const Example = () => {
    const text = 'Max text length: 200 characters. If text length is more than 200 characters, the text will be cut. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
    const externalLink = { text: 'Take action', action: () => alert('click') }
    const link = { text: 'Open page', url: 'javascript:void(0)' }
    return (<Notification text={text} externalLink={externalLink} link={link} />);
}`
            },
        },
    },
};

export const Autohide = ({
    text = 'User communication coming from the system or from another user, i.e., inbox message',
    externalLink = { text: 'Take action', action: () => alert('click') },
    link = { text: 'Open page', url: 'javascript:void(0)' },
    ...args
}: NotificationProps) => (
    <>
        <Notification
            text={'Here is a clear explanation of the message props: autohide'}
            theme="info"
            externalLink={{ text: 'Take action', action: () => alert('click') }}
            link={{ text: 'Open page', url: 'javascript:void(0)' }}
        />
        <Notification
            text={'Here is a clear explanation of the message props: autohide'}
            theme="negative"
            externalLink={{ text: 'Take action', action: () => alert('click') }}
            link={{ text: 'Open page', url: 'javascript:void(0)' }}
        />
        <Notification
            text={'Here is a clear explanation of the message props: autohide duration= 10000'}
            theme="warning"
            autoHideDuration={10000}
            externalLink={{ text: 'Take action', action: () => alert('click') }}
            link={{ text: 'Open page', url: 'javascript:void(0)' }}
        />
        <Notification
            text={'Here is a clear explanation of the message props: autohide duration= 20000'}
            theme="positive"
            autoHideDuration={20000}
            externalLink={{ text: 'Take action', action: () => alert('click') }}
            link={{ text: 'Open page', url: 'javascript:void(0)' }}
        />
    </>
);


