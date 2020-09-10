import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { EpoInput as EpoTextField } from '../../..';
import { engine } from './1-input-base.stories';
import { text, boolean, select } from '@storybook/addon-knobs';
import { DocInput } from '../doc';

export default {
	title: 'Input',
};

<<<<<<< HEAD

storiesOf('Form/Input', module)
=======
storiesOf('Input', module)
>>>>>>> 6d726e43b1a4a6827fc84f1189a1c71ab5c62da5
	.addParameters({
		info: { disable: false, propTables: [DocInput], inline: true },
	})
	.add('Input Playground', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '400px', marginLeft: '40px' }}>
				<EpoTextField
					placeholder={text('placeholder', 'Placeholder')}
					onChange={(_e: any) => console.log('change')}
					error={boolean('error', false)}
					positive={boolean('positive', false)}
					required={boolean('required', false)}
					iconBefore={text('iconBefore', 'search')}
					iconAfter={text('iconAfter', 'settings')}
					size={select(
						'size',
						{
							default: 'default',
							large: 'large',
							compact: 'compact',
						},
						'default',
					)}
					disabled={boolean('disabled', false)}
				/>
			</div>
		</StyletronProvider>
	));
