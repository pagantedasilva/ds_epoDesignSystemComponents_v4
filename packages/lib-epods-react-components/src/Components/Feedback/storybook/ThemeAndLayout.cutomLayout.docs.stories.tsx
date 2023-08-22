import React from 'react';

import { Primary } from '@storybook/addon-docs/blocks';
import { playgroundStyles, PlaceholderComponent } from '../../../Utilities/utils/Storybook/Customs';

import { Feedback } from '..';
import { NotificationFooter } from '../../Notification';
import { Link } from '../../Link';
import { Button } from '../../Button';

export default {
    title: 'Overlays/Feedback/Theme and layout/Cutom Layout',
    component: Feedback,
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
    const text = 'Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
    const link = { text: 'Open page', url: 'javascript:void(0)' }
    return (
        <div className="p-m my-0" style={{ height: '120px' }}>
            <Feedback text={text} link={link} className="w-100" />
        </div>
    );
}`
            },
        },
    },
};

export const CutomLayout = () => (
    <div>
        <Feedback
            link={{ text: `Undo`, url: 'javascript:void(0)' }}
            className="w-100"
            text={<div className="w-100">
                <PlaceholderComponent className="mt-0"/>
                <NotificationFooter>
                    <Link href="#">Read more</Link>
                    <Button>Go</Button>
                </NotificationFooter>
            </div>} 
        >
        </Feedback>
    </div>
);