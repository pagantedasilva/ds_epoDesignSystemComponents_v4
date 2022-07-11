import React from 'react';

import { Primary } from '@storybook/addon-docs/blocks';
import { playgroundStyles, PlaceholderComponent } from '../../../Utilities/utils/Storybook/Customs';

import { Notification, NotificationFooter, NotificationProps } from '..';
import { Link } from '../../Link';
import { Button } from '../../Button';

export default {
    title: 'Overlays/Notification/Theme and layout/Basic',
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
    const title = 'Notification title'
    return (<Notification title={title} >
        <PlaceholderComponent />
        <NotificationFooter>
            <Link href="#">Read more</Link>
            <Button>Go</Button>
        </NotificationFooter>
    </Notification>);
}`
            },
        },
    },
};

export const Basic = ({
    text = 'User communication coming from the system or from another user, i.e., inbox message',
    externalLink,
    link,
    ...args
}: NotificationProps) => <Notification {...args} text={text} />;