import React from 'react';
import { Feedback } from '../../../../../lib-epods-react-components/src/Components/Feedback';
import { argTypes } from './config/argTypes';

export default {
    title: 'Overlays/Feedback/Theme and layout/Max Length',
    component: Feedback,
	argTypes: argTypes,
};

export const MaxLength = ({...args} ) => {
    const text = 'Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
    const link = { text: 'Open page', url: 'javascript:void(0)' }
    return (
        <div className="p-m my-0" style={{ height: '120px', paddingRight: '80px' }}>
            <Feedback {...args}  text={text} link={link} className="w-100" />
        </div>
    );
}