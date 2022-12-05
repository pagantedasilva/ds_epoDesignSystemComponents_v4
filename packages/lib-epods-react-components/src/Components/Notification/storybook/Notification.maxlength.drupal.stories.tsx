import React from 'react';

import { Primary } from '@storybook/addon-docs/blocks';
import { playgroundStyles, PlaceholderComponent } from '../../../Utilities/utils/Storybook/Customs';

import { Notification, NotificationFooter } from '..';

export default {
    title: 'Drupal/Overlays/Notification/MaxLength',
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
    const text = 'Max text length: 200 characters. If text length is more than 200 characters, the text will be cut. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
    const externalLink = { text: 'Take action', action: () => alert('click') }
    const link = { text: 'Open page', url: 'javascript:void(0)' }
    return (<Notification text={text} externalLink={externalLink} link={link} />);
}`
            },
        },
    },
};

export const Example = () => {
    const text = 'Max text length: 200 characters. If text length is more than 200 characters, the text will be cut. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
    const externalLink = { text: 'Take action', action: () => alert('click') }
    const link = { text: 'Open page', url: 'javascript:void(0)' }

    return (
        <div className="p-m my-0" style={{ height: '240px' }}>
            <Notification text={text} externalLink={externalLink} link={link} />
        </div>);
}