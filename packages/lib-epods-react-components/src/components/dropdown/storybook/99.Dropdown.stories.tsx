import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { text, boolean, select, number } from '@storybook/addon-knobs';
import { Dropdown as EpoDropdown } from '../index';
import { DocDropdown } from '../doc';
import { engine } from '../../../../.storybook/stories/0-Welcome.stories';
import { action } from '@storybook/addon-actions';
import { FormControl } from 'components/index';

export default {
	title: 'Playground/Form/Dropdown',
	component: DocDropdown,
	/* decorators: [host({
  title: 'Assets / Form / Dropdown',
  padding: '16px', display: 'flex', 
  align: 'left top', height: '400px'
  })], */
	/* decorators: [story => (
    <StyletronProvider value={engine}>
      {story()}
    </StyletronProvider>
  )], */
	/* parameters: {
    info: { disable: false, propTables: [DocDropdown], inline: true },
    viewport: { defaultViewport: 'XL2' },
    props: {propTables: [DocDropdown]}
  }, */
};

const value: any[] = [];

storiesOf('Dropdown', module)
	.addParameters({
		info: { disable: false, propTables: [DocDropdown], inline: false },
	})
	.add('Basic Dropdown', () => (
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
					creatable={boolean('creatable', false)}
					clearable={boolean('clearable', false)}
					isLoading={boolean('isLoading', false)}
					multi={boolean('multi', false)}
					filterOutSelected={boolean('filterOutSelected', false)}
					required={boolean('required', false)}
					searchable={boolean('searchable', false)}
					placeholder={text('placeholder', 'Select colour')}
					closeOnSelect={boolean('closeOnSelect', true)}
					backspaceRemoves={boolean('closeOnSelect', true)}
					deleteRemoves={boolean('closeOnSelect', true)}
					escapeClearsValue={boolean('closeOnSelect', true)}
					openOnClick={boolean('closeOnSelect', true)}
					type={select(
						'type',
						{
							Select: 'select',
							Search: 'search',
						},
						'select',
					)}
					size={select(
						'size',
						{
							Default: 'default',
							Compact: 'compact',
							Large: 'large',
						},
						'default',
					)}
					noResultsMsg={<p>no result msg</p>}
					getOptionLabel={({ option }: any) => option.label}
					getValueLabel={({ option }: any) => option.label}
					onChange={action('dropdown-onChange')}
					onInputChange={action('dropdown-onInputChange')}
					onOpen={action('dropdown-onOpen')}
					onClose={action('dropdown-onClose')}
					allowed={boolean('allowed', true)}
					displayMode={number('mode', 0)}
				/>
			</FormControl>
		</StyletronProvider>
	));
