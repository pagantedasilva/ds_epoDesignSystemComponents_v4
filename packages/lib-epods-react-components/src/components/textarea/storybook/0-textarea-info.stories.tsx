import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Textarea, Icon } from '../../..';
import { DocTextArea } from '../doc';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-textarea-' });
import { State, Store } from '@sambego/storybook-state';
import { boolean, number, text } from '@storybook/addon-knobs';
import { action } from '@storybook/addon-actions';
import View from '../view';

export default {
	title: 'Textarea',
	component: Textarea,
};

const store = new Store({
	value: '',
});

const textareaHandler = (e: any) => {
	store.set({ value: e.target.value });
};

storiesOf('Form/Textarea', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocTextArea],
			components: { textarea: View },
			inline: true,
			source: true,
		},
	})
	.add('Textarea info', () => (
		<StyletronProvider value={engine}>
			<View
				resizable={boolean('resizable', false)}
				clearable={boolean('clearable', false)}
				required={boolean('required', false)}
				disabled={boolean('disabled', false)}
				error={boolean('error', false)}
				positive={boolean('positive', false)}
				allowed={boolean('allowed', true)}
				displayMode={number('mode', 1)}
				denied={<Icon icon="warning" />}
				placeholder="Write a letter"
				value={text('value', 'Hello...')}
				data-attr="Apareces"
				name="textarea"
				id="T-001"
				key="1"
				aria-errormessage="string"
				aria-label="string"
				aria-labelledby="string"
				aria-describedby="string"
				onBlur={(e: any) => console.info('onBlur: ', e)}
				onChange={(e: any) => console.info('onChange: ', e)}
				onKeyDown={(e: any) => console.info('onKeyDown: ', e)}
				onKeyPress={(e: any) => console.info('onKeyPress: ', e)}
				onKeyUp={(e: any) => console.info('onKeyUp: ', e)}
				onFocus={(e: any) => console.info('onFocus: ', e)}
			/>
		</StyletronProvider>
	));
