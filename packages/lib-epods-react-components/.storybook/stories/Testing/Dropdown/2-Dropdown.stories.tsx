import * as React from 'react';
import { text, boolean, select, number } from '@storybook/addon-knobs';
//import { action } from '@storybook/addon-actions';
import { Dropdown as EpoDropdown, DocDropdown } from '../../../../src';
import { Provider as StyletronProvider } from 'styletron-react';
//import { host } from 'storybook-host';
import { engine } from '../../0-Welcome.stories';

const value: any[] = [];

// Dropdown.propTy

export const Dropdown = () => (
	<>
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
				/* onChange={action('dropdown-onChange')}
    onInputChange={action('dropdown-onInputChange')}
    onOpen={action('dropdown-onOpen')}
    onClose={action('dropdown-onClose')} */
			/>
		</StyletronProvider>
	</>
);

export default {
	title: 'Playground/Form/Dropdown',
	component: DocDropdown,
	/* decorators: [host({
  title: 'Assets / Form / Dropdown',
  padding: '16px', display: 'flex', 
  align: 'left top', height: '400px'
  })], */
	parameters: {
		info: { disable: false, component: Dropdown },
		viewport: { defaultViewport: 'XL2' },
		props: { propTables: [DocDropdown] },
	},
};
