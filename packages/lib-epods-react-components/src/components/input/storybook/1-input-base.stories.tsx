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

storiesOf('Doc|Form', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocInput],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			const [value, setValue] = useState('Init value');
		
			return (
				<Input placeholder="Placeholder" clearable value={value} aria-label="Real label" onChange={(e: any) => setValue(e.target.value)} />
				<br />
				<p><b>Value: </b> {value}</p>
			);
		};`,
		},
	})
	.add('Input', () => (
		<StyletronProvider value={engine}>
			<Demo />
		</StyletronProvider>
	));
