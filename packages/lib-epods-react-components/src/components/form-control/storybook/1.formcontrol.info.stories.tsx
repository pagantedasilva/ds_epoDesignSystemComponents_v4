import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { DocFormControl } from '../doc';
import { FormControl } from '..';
import { Input } from 'components/input';
export const engine = new Styletron({ prefix: 'epo-fcontrol-' });

export default {
	title: 'Form Control',
};

storiesOf('Experimental/Form control', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocFormControl],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			const [value, setValue] = useState('Init value');
		
			return (
				<FormControl
					label={"label"}
					caption={() => "caption"}
					required
				>
					<Input />
				</FormControl>
			);
		};`,
		},
	})
	.add('Form-control info', () => (
		<StyletronProvider value={engine}>
			<FormControl label={'label'} caption={() => 'caption'} required>
				<Input />
			</FormControl>
		</StyletronProvider>
	));
