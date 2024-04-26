import React from 'react';
import { Feedback } from '../../../../../lib-epods-react-components/src/Components/Feedback';
import { argTypes } from './config/argTypes';

export default {
    title: 'Overlays/Feedback/Theme and layout/Multiline With No Ellipsis',
    component: Feedback,
	argTypes: argTypes,
};

export const MultilineWithNoEllipsis = ({...args} ) => (
    <div>
        <Feedback {...args} 
            link={{ text: `Undo`, url: 'javascript:void(0)' }}
            noEllipsis
            multiline
            overrides={{
                Body: {
                    style: {
                        fontSize: '8px',
                    },
                },
            }}
            text={
                'Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
            }
            className="w-100"
        />
    </div>
);