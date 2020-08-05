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

/*
 * 
export interface Options {
    text?: string;
    header?: boolean;
    inline?: boolean;
    source?: boolean;
    propTables?: Array<ComponentType<any>> | false;
    propTablesExclude?: Array<ComponentType<any>>;
    styles?: object;
    components?: {
        [key: string]: ComponentType<any>
    };
    maxPropsIntoLine?: number;
    maxPropObjectKeys?: number;
    maxPropArrayLength?: number;
    maxPropStringLength?: number;
    TableComponent?: ComponentType<TableComponentOptionProps>;
    excludedPropTypes?: string[];
}
 */
storiesOf('Textarea', module)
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
				/* resizable={boolean('resizable', false)}
				clearable={boolean('clearable', false)}
				required={boolean('required', false)}
				disabled={boolean('disabled', false)}
				error={boolean('error', false)}
				positive={boolean('positive', false)}
				allowed={boolean('allowed', true)}
				displayMode={number('mode', 1)}
				denied={<Icon icon="warning" />}
				placeholder="Write a letter"
				value={text('value', 'Hello...')} */
				data-attr="Apareces"
				name="textarea"
				id="T-001"
				key="1"
				aria-errormessage="string"
				aria-label="string"
				aria-labelledby="string"
				aria-describedby="string"
				onBlur={action('textarea-onBlur')}
				onChange={action('textarea-onChange')}
				onKeyDown={action('textarea-onKeyDown')}
				onKeyPress={action('textarea-onKeyPress')}
				onKeyUp={action('textarea-onKeyUp')}
				onFocus={action('textarea-onFocus')}
			/>
		</StyletronProvider>
	));
