import React from 'react';
import { Feedback, FeedbackProps } from '../../../../../lib-epods-react-components/src/Components/Feedback';
import { argTypes } from './config/argTypes';

export default {
	title: 'Overlays/Feedback',
	component: Feedback,
	argTypes: argTypes,
	args: {
		story: "prod"
	},
};

export const PlaygroundLite = ({ text = 'This is an example of a feedback message', ...args }: FeedbackProps) => {
	return (
		<div className="p-m my-0" style={{ height: '120px', paddingRight: '80px' }}>
			<Feedback {...args} text={text} />
		</div>
	);
};
