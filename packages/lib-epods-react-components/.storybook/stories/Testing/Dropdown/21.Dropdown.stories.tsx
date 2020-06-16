import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { text, boolean, select, number } from '@storybook/addon-knobs';
import { Dropdown as EpoDropdown, DocDropdown } from '../../../../src';
import { engine } from '../../0-Welcome.stories';
import { action } from '@storybook/addon-actions';
import { FormControl } from 'components/index';
import { SIZE } from 'components/dropdown/types';

export default {
	title: 'Playground/Form/Dropdown',
	component: DocDropdown,
};

const value: any[] = [];

storiesOf('Dropdown', module)
	.addParameters({
		info: { disable: false, propTables: [DocDropdown], inline: false },
	})
	.add('Dropdown sizes', () => (
		<StyletronProvider value={engine}>
			<EpoDropdown
				size={SIZE.compact}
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
			<br />
			<EpoDropdown
				size={SIZE.large}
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
