import React from 'react';
import { Feedback } from '../../../../../lib-epods-react-components/src/Components/Feedback';
import { argTypes } from './config/argTypes';

export default {
    title: 'Overlays/Feedback/Theme and layout/Tooltip',
    component: Feedback,
	argTypes: argTypes,
};

export const Tooltip = ({...args} ) => {
    const feedbackSimpleText = 'Feedback message';
    return (
        <Feedback {...args} 
            displayTitleOnTooltip
            text={feedbackSimpleText}
            link={{ text: `Undo`, url: 'javascript:void(0)' }}
            className="w-100"
        />
    )
};