import React from 'react';

import { Primary } from '@storybook/addon-docs/blocks';
import { playgroundStyles, PlaceholderComponent } from '../../../Utilities/utils/Storybook/Customs';

import { Feedback, FeedbackProps } from '..';

export default {
    title: 'Overlays/Feedback/Behaviours/Autohide',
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


const feedbackLongText = 'Here is a clear explanation of the message props: autohide duration= 10000';
export const Autohide = ({ ...args }: FeedbackProps) => (
    <>
        <Feedback text={feedbackLongText} autoHideDuration={10000} kind="info" className="w-100" />
        <br />
        <Feedback text={feedbackLongText} autoHideDuration={10000} kind="negative" className="w-100" />
        <br />
        <Feedback text={feedbackLongText} kind="warning" autoHideDuration={10000} className="w-100" />
        <br />
        <Feedback text={feedbackLongText} kind="positive" autoHideDuration={20000} className="w-100" />
    </>
);
