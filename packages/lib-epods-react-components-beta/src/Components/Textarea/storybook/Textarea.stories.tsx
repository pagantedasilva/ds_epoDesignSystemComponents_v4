import React from 'react';

import { DocTextarea as Textarea, IPropTypes } from './TextareaDoc';
import '@epo/css-framework-alpha/lib/index.min.css';
import { FormControl } from '../../Form-control';

export default {
	title: 'Form/Textarea',
	component: Textarea,
	parameters: {
		actions: {
			//argTypesRegex: '^on.*',
			//handles: ['mouseover', 'click .btn'],
		},
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export const Info = (args: IPropTypes<any>) => (
	<FormControl
		label="Textarea:"
		error
		caption={() => (
			<div style={{ display: 'flex', justifyContent: 'space-between' }}>
				<div>Counter: 5000000 characters</div>
				<div>of 4000</div>
			</div>
		)}
	>
		<Textarea {...args} id="textarea"></Textarea>
	</FormControl>
);
