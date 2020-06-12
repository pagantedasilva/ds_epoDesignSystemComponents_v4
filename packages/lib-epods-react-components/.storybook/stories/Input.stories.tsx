import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Input as EpoTextField, EpoInput, Button } from '../../src';

// const engine
import { engine } from './0-Welcome.stories';
import { text, boolean, number, object } from '@storybook/addon-knobs';

export default {
	title: 'Input',
};

storiesOf('Input', module)
	.addParameters({
		info: {
			propTables: [],
			// propTablesExclude: ['DevProvider', 'WithAuth'],
			inline: false,
			text: `
			description or documentation about my component, supports markdown
		 
			~~~js
			<Button>Click Here</Button>
			~~~
		  `,
		},
	})
	.add('Basic Input', () => (
		<StyletronProvider value={engine}>
			<EpoTextField
				allowed={boolean('allowed', false)}
				displayMode={number('mode', 0)}
				label={text('label', 'Input label')}
				placeholder={text('placeholder', 'Placeholder')}
				value={text('value', '')}
				required={boolean('required', true)}
				iconBefore={text('iconBefore', '')}
				disabled={boolean('disabled', false)}
			/>
		</StyletronProvider>
	));
