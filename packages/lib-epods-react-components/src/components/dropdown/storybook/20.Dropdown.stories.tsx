import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Dropdown as EpoDropdown } from '../index';
import { DocDropdown } from '../doc';
import { engine } from '../../../../.storybook/stories/0-Welcome.stories';

export default {
	title: 'Playground/Form/Dropdown',
	component: DocDropdown,
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const value: any[] = [];

storiesOf('Dropdown', module)
	.addParameters({
		info: { disable: false, propTables: [DocDropdown], inline: false },
	})
	.add('Dropdown status', () => (
		<StyletronProvider value={engine}>
			<EpoDropdown
				options={[
					{ id: 'AliceBlue', color: '#F0F8FF' },
					{ id: 'AntiqueWhite', color: '#FAEBD7' },
					{ id: 'Aqua', color: '#00FFFF' },
					{ id: 'Aquamarine', color: '#7FFFD4' },
					{ id: 'Azure', color: '#F0FFFF' },
					{ id: 'Beige', color: '#F5F5DC' },
				]}
				labelKey="id"
				valueKey="color"
				searchable={false}
				clearable={false}
				positive={true}
			/>
			<br />
			<EpoDropdown
				options={[
					{ id: 'AliceBlue', color: '#F0F8FF' },
					{ id: 'AntiqueWhite', color: '#FAEBD7' },
					{ id: 'Aqua', color: '#00FFFF' },
					{ id: 'Aquamarine', color: '#7FFFD4' },
					{ id: 'Azure', color: '#F0FFFF' },
					{ id: 'Beige', color: '#F5F5DC' },
				]}
				labelKey="id"
				valueKey="color"
				searchable={false}
				clearable={false}
				error={true}
			/>
			<br />
			<EpoDropdown
				options={[
					{ id: 'AliceBlue', color: '#F0F8FF' },
					{ id: 'AntiqueWhite', color: '#FAEBD7' },
					{ id: 'Aqua', color: '#00FFFF' },
					{ id: 'Aquamarine', color: '#7FFFD4' },
					{ id: 'Azure', color: '#F0FFFF' },
					{ id: 'Beige', color: '#F5F5DC' },
				]}
				labelKey="id"
				valueKey="color"
				searchable={false}
				clearable={false}
				disabled
			/>
			<br />
			<EpoDropdown
				options={[
					{ id: 'AliceBlue', color: '#F0F8FF' },
					{ id: 'AntiqueWhite', color: '#FAEBD7' },
					{ id: 'Aqua', color: '#00FFFF' },
					{ id: 'Aquamarine', color: '#7FFFD4' },
					{ id: 'Azure', color: '#F0FFFF' },
					{ id: 'Beige', color: '#F5F5DC' },
				]}
				labelKey="id"
				valueKey="color"
				searchable={false}
				clearable={false}
			/>
		</StyletronProvider>
	));
