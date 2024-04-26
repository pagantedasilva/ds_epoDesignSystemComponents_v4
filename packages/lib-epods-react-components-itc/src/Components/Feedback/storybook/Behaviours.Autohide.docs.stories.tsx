import React from 'react';
import { Feedback, FeedbackProps } from '../../../../../lib-epods-react-components/src/Components/Feedback';
import { argTypes } from './config/argTypes';

export default {
    title: 'Overlays/Feedback/Behaviours/Autohide',
    component: Feedback,
	argTypes: argTypes,
};


const feedbackLongText = 'Here is a clear explanation of the message props: autohide duration= 10000';
export const Autohide = ({ ...args }: FeedbackProps) => (
    <>
        <Feedback {...args}  text={feedbackLongText} autoHideDuration={10000} kind="info" className="w-100" />
    </>
);
