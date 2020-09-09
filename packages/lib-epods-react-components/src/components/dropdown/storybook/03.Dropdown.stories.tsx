import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { text, boolean, select, number } from '@storybook/addon-knobs';
import { Dropdown as EpoDropdown, DocDropdown } from '../../..';
import { engine } from './00.Dropdown.stories';
import { action } from '@storybook/addon-actions';
import { FormControl } from 'components/index';
import { TYPE } from 'components/dropdown/types';

export default {
	title: 'Form|Dropdown',
	component: DocDropdown,
};

const value: any[] = [];

storiesOf('Form/Dropdown', module).add('With icon', () => (
		<StyletronProvider value={engine}>
				<EpoDropdown
					options={[
						{ label: 'BAliceBlue', id: '#F0F8FF' },
						{ label: 'AntiqueWhite', id: '#FAEBD7' },
						{ label: 'Aqua', id: '#00FFFF' },
						{ label: 'Aquamarine', id: '#7FFFD4' },
						{ label: 'Azure', id: '#F0FFFF' },
						{ label: 'Beige', id: '#F5F5DC' },
					]}
					value={value}
					onChange={action('dropdown-onChange')}
					onInputChange={action('dropdown-onInputChange')}
					onOpen={action('dropdown-onOpen')}
					onClose={action('dropdown-onClose')}
					labelKey="label"
					valueKey="id"
					type={TYPE.search}
					searchable={true}
					icon="chat"
					clearable={true}
					creatable={true}
					openOnClick={false}
					//onChange={({value}) => setValue(value)}
				/>

			<hr />

				<EpoDropdown
					options={[
						{ label: 'BAliceBlue', id: '#F0F8FF' },
						{ label: 'AntiqueWhite', id: '#FAEBD7' },
						{ label: 'Aqua', id: '#00FFFF' },
						{ label: 'Aquamarine', id: '#7FFFD4' },
						{ label: 'Azure', id: '#F0FFFF' },
						{ label: 'Beige', id: '#F5F5DC' },
					]}
					value={value}
					onChange={action('dropdown-onChange')}
					onInputChange={action('dropdown-onInputChange')}
					onOpen={action('dropdown-onOpen')}
					onClose={action('dropdown-onClose')}
					labelKey="label"
					valueKey="id"
					type={TYPE.search}
					searchable={false}
					iconButton="chat"
					clearable={true}
					//onChange={({value}) => setValue(value)}
				/>
		</StyletronProvider>
	));
