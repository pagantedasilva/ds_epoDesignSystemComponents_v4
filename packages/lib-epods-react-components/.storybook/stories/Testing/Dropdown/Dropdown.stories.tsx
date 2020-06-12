import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { text, boolean, select, number } from '@storybook/addon-knobs';
import { Dropdown as EpoDropdown, DocDropdown } from '../../../../src';
import { engine } from '../../0-Welcome.stories';
import { action } from '@storybook/addon-actions';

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
	.add('Basic Icons', () => (
		<StyletronProvider value={engine}>
			<EpoDropdown
				options={[
					{ label: 'AliceBlue', id: '#F0F8FF' },
					{ label: 'AntiqueWhite', id: '#FAEBD7' },
					{ label: 'Aqua', id: '#00FFFF' },
					{ label: 'Aquamarine', id: '#7FFFD4' },
					{ label: 'Azure', id: '#F0FFFF' },
					{ label: 'Beige', id: '#F5F5DC' },
				]}
				value={value}
				creatable={boolean('creatable', false)}
				clearable={boolean('clearable', false)}
				disabled={boolean('disabled', false)}
				error={boolean('error', false)}
				positive={boolean('positive', false)}
				isLoading={boolean('isLoading', false)}
				multi={boolean('multi', false)}
				required={boolean('required', false)}
				searchable={boolean('searchable', false)}
				placeholder={text('placeholder', 'Select colour')}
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
		</StyletronProvider>
	));
