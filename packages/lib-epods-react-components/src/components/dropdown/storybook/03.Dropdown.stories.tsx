import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { boolean } from '@storybook/addon-knobs';
import { Dropdown as EpoDropdown } from '../index';
import { DocDropdown } from '../doc';
import { engine } from '../../../../.storybook/stories/0-Welcome.stories';
import { action } from '@storybook/addon-actions';
import { FormControl } from 'components/index';
import { TYPE } from 'components/dropdown/types';

export default {
	title: 'Playground/Form/Dropdown',
	component: DocDropdown,
};

const value: any[] = [];

storiesOf('Dropdown', module)
	.addParameters({
		info: { disable: false, propTables: [DocDropdown], inline: false },
	})
	.add('With icon', () => (
		<StyletronProvider value={engine}>
			<FormControl
				label={() => 'label'}
				caption={() => 'caption'}
				positive={boolean('positive', false, 'FormControl')}
				error={boolean('error', false, 'FormControl')}
				disabled={boolean('disabled', false, 'FormControl')}
			>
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
			</FormControl>

			{/* <hr />

			<FormControl
				label={() => 'label'}
				caption={() => 'caption'}
				positive={boolean('positive', false, 'FormControl')}
				error={boolean('error', false, 'FormControl')}
				disabled={boolean('disabled', false, 'FormControl')}
			>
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
			</FormControl> */}
		</StyletronProvider>
	));
