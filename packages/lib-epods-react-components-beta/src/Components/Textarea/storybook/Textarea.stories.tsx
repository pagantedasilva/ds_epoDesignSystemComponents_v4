import React from 'react';

import { DocTextarea as _Textarea, IPropTypes } from './TextareaDoc';
import '@epo/css-framework-alpha/lib/index.min.css';
import { FormControl } from '../../Form-control';
import { Textarea } from '..';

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
		label={
			<>
				Textarea: <span className="regular">(optional)</span>
			</>
		}
		caption={() => (
			<div style={{ display: 'flex', justifyContent: 'space-between' }}>
				<div>Counter: xxx characters</div>
				<div>of 4000</div>
			</div>
		)}
	>
		<Textarea {...args} placeholder="Placeholder" id="textarea"></Textarea>
	</FormControl>
);

export const Disabled = (args: IPropTypes<any>) => (
	<FormControl
		disabled
		label={
			<>
				Textarea: <span className="regular">(optional)</span>
			</>
		}
	>
		<Textarea {...args} placeholder="Placeholder" id="textarea-d"></Textarea>
	</FormControl>
);

export const Error = (args: IPropTypes<any>) => (
	<FormControl
		error
		label={
			<>
				Textarea: <span className="regular">(optional)</span>
			</>
		}
	>
		<Textarea {...args} placeholder="Placeholder" disabled id="textarea-e"></Textarea>
	</FormControl>
);

export const Positive = (args: IPropTypes<any>) => (
	<FormControl
		positive
		label={
			<>
				Textarea: <span className="regular">(optional)</span>
			</>
		}
	>
		<Textarea {...args} placeholder="Placeholder" disabled id="textarea-p"></Textarea>
	</FormControl>
);

export const Readonly = (args: IPropTypes<any>) => (
	<FormControl
		label={
			<>
				Textarea: <span className="regular">(optional)</span>
			</>
		}
	>
		<Textarea readonly placeholder="Placeholder" {...args} disabled id="textarea-r"></Textarea>
	</FormControl>
);

export const Resizable = (args: IPropTypes<any>) => (
	<FormControl
		label={
			<>
				Textarea: <span className="regular">(optional)</span>
			</>
		}
	>
		<Textarea resizable placeholder="Placeholder" {...args} disabled id="textarea-r"></Textarea>
	</FormControl>
);
