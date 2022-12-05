import React from 'react';

import { Primary } from '@storybook/addon-docs/blocks';
import { playgroundStyles, PlaceholderComponent } from '../../../Utilities/utils/Storybook/Customs';

import { Notification, NotificationFooter } from '..';
import { Link } from '../../Link';
import { Button } from '../../Button';

export default {
    title: 'Drupal/Overlays/Notification/CustomContentAndFooter',
    component: Notification,
    parameters: {
		epo: 'drupal-playground',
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

export const Example = () => {
    const title = 'Notification title'
    return (<div className="p-m my-0" style={{ height: '280px' }}>
        <Notification title={title} >
            <PlaceholderComponent />
            <NotificationFooter>
                <Link href="#">Read more</Link>
                <Button>Go</Button>
            </NotificationFooter>
        </Notification>
    </div>);
}