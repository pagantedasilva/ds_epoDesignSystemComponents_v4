import React from 'react';

import { Primary } from '@storybook/addon-docs/blocks';
import { playgroundStyles, PlaceholderComponent } from '../../../Utilities/utils/Storybook/Customs';

import { Feedback, FeedbackProps } from '..';

export default {
    title: 'Overlays/Feedback/Theme and layout/Tooltip',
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
                code: `export const Tooltip = () => {
    const feedbackSimpleText = 'Feedback message';
    return (
        <Feedback
            displayTitleOnTooltip
            text={feedbackSimpleText}
            link={{ text: 'Undo', url: 'javascript:void(0)' }}
            className="w-100"
        />
    )
}`
            },
        },
    },
};

export const Tooltip = () => {
    const feedbackSimpleText = 'Feedback message';
    return (
        <Feedback
            displayTitleOnTooltip
            text={feedbackSimpleText}
            link={{ text: `Undo`, url: 'javascript:void(0)' }}
            className="w-100"
        />
    )
};