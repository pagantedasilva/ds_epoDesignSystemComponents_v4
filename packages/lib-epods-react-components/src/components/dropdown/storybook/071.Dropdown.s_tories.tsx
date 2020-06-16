/* eslint-disable @typescript-eslint/no-use-before-define */
import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { boolean } from '@storybook/addon-knobs';
import { Dropdown as EpoDropdown } from '../index';
import { DocDropdown } from '../doc';
import { engine } from '../../../../.storybook/stories/0-Welcome.stories';
import { action } from '@storybook/addon-actions';
import { FormControl } from 'components/index';
import ToggleExample from '../../../../.storybook/stories/Examples/ToggleExample';
import { State, Store } from '@sambego/storybook-state';
import { Icon } from 'components/icon';

export default {
	title: 'Playground/Form/Dropdown',
	component: DocDropdown,
};

const beforeOptions = {
	default: (
		<span style={{ paddingRight: '8px' }}>
			<Icon icon="check" color="transparent" />
		</span>
	),
	selected: (
		<span style={{ paddingRight: '8px' }}>
			<Icon icon="check" color="var(--epods--color-primary)" />
		</span>
	),
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const handleDelete = (_event: any, _id: string) => {
	//event.stopPropagation();
	console.log('handleDelete');
	const nextOptions = store.get('options');
	nextOptions.forEach((item: any, index: number) => {
		if (item.id == _id) {
			nextOptions.splice(index, 1);
		}
	});
	store.set({ options: nextOptions });
};

const handleStar = (_event: any, _id: string) => {
	const nextOptions = store.get('options');
	let findIndex = -1;
	let nextChecked = false;
	nextOptions.forEach((item: any, index: number) => {
		if (item.id == _id) {
			findIndex = index;
			nextChecked = !item.checked;
		}
	});

	if (findIndex >= 0) {
		const foo = nextOptions[findIndex];
		foo.checked = nextChecked;
		foo.after = afterItem(nextChecked, _id);
		nextOptions[findIndex] = foo;

		console.log('STRING', nextOptions, JSON.stringify(nextOptions));
		store.set({ options: nextOptions });
	}
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const afterOptions = (color: string) => {
	return {
		marginRight: '8px',
		height: '16px',
		width: '16px',
		borderRadius: '4px',
		display: 'inline-block',
		backgroundColor: color,
		border: '1px solid #999',
	};
};
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const afterItem = (_checked: any, _id: string) => {
	// return (
	// 	<>
	// 		<span style={afterOptions(_id)}></span> {_id}
	// 	</>
	// );
	return (
		<ToggleExample
			checked={_checked}
			checkmarkType="toggle"
			checkmarkIcon="star"
			checkmarkIconActive="orange"
			onChange={(event: any) => handleStar(event, _id)}
		/>
	);
};

const store = new Store({
	value: [],
	summary: '0 color(s) selected',
	options: [
		{
			label: 'BAliceBlue',
			id: '#F0F8FF',
			checked: false,
			after: afterItem(false, '#F0F8FF'),
		},
		{
			label: 'AntiqueWhite',
			id: '#FAEBD7',
			checked: false,
			after: afterItem(false, '#FAEBD7'),
		},
		{
			label: 'Aqua',
			id: '#00FFFF',
			checked: false,
			after: afterItem(false, '#00FFFF'),
		},
		{
			label: 'Aquamarine',
			id: '#7FFFD4',
			checked: false,
			after: afterItem(false, '#7FFFD4'),
		},
		{
			label: 'Azure',
			id: '#F0FFFF',
			checked: false,
			after: afterItem(false, '#F0FFFF'),
		},
		{
			label: 'Beige',
			id: '#F5F5DC',
			checked: false,
			after: afterItem(false, '#F5F5DC'),
		},
	],
});

const summary = (e: any) => {
	const nextOptions = store.get('options');
	// const nextValues = store.get('value');
	let findIndex = 0;
	nextOptions.forEach((item: any) => {
		if (item.checked) {
			findIndex++;
		}
	});
	store.set({ summary: e.value?.length + ' colour(s) selected, ' + findIndex + ' favourite colour(s)' });
};

storiesOf('Dropdown', module)
	.addParameters({
		info: { disable: false, propTables: [DocDropdown], inline: false },
	})
	.add('Multi II.V', () => (
		<StyletronProvider value={engine}>
			<State store={store}>
				{(state: any) => {
					return (
						<FormControl
							label={() => 'label'}
							caption={() => 'caption'}
							positive={boolean('positive', false, 'FormControl')}
							error={boolean('error', false, 'FormControl')}
							disabled={boolean('disabled', false, 'FormControl')}
						>
							<EpoDropdown
								options={state.options}
								value={state.value}
								onChange={(e: any) => summary(e)}
								onInputChange={action('dropdown-onInputChange')}
								onOpen={action('dropdown-onOpen')}
								onClose={action('dropdown-onClose')}
								labelKey="label"
								valueKey="id"
								searchable={true}
								clearable={false}
								multi={true}
								filterOutSelected={false}
								closeOnSelect={false}
								placeholder=""
								itemBefore={beforeOptions}
								textMultiSummary={state.summary}
								//onChange={({value}) => setValue(value)}
							/>
						</FormControl>
					);
				}}
			</State>
		</StyletronProvider>
	));
