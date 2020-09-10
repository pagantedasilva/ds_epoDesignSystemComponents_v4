import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Input } from '../../..';
import { Client as Styletron } from 'styletron-engine-atomic';
import { DocInput } from '../doc';
import { Demo } from './story-components';
export const engine = new Styletron({ prefix: 'epo-input-' });

export default {
	title: 'Input',
};

<<<<<<< HEAD
storiesOf('Form/Input', module)
.addParameters({
	info: {
		disable: false,
		propTables: [DocInput],
		inline: true,
		source: false,
		text: `
=======
storiesOf('Input', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocInput],
			inline: true,
			source: false,
			text: `
>>>>>>> 6d726e43b1a4a6827fc84f1189a1c71ab5c62da5
		export const Demo = () => {
			const [value, setValue] = useState('Init value');
		
			return (
				<Input placeholder="Placeholder" value={value} onChange={(e: any) => setValue(e.target.value)} />
				<br />
				<p><b>Value: </b> {value}</p>
			);
		};`,
		},
	})
	.add('Input Base', () => (
		<StyletronProvider value={engine}>
			<Demo />
		</StyletronProvider>
	));
