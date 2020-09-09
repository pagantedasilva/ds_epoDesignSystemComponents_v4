import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { text, boolean, select, number } from '@storybook/addon-knobs';
import { Dropdown as EpoDropdown, DocDropdown } from '../../../..';
import { engine } from '../00.Dropdown.stories';
import { action } from '@storybook/addon-actions';
import { FormControl } from 'components/index';

export default {
	title: 'FormControl',
	component: DocDropdown,
};

const value: any[] = [];

storiesOf('Form/Dropdown/Drupal', module).add('FormControl', () => (
		<StyletronProvider value={engine}>
			<FormControl
				label={'label'}
				caption={() => 'caption'}
				positive={false}
				error={false}
				disabled={false}
				required={true}
			>
			<EpoDropdown
				preset={'select'}
				options={[
					{ label: 'AntiqueWhite', id: '#FAEBD7' },
					{ label: 'Aqua', id: '#00FFFF' },
					{ label: 'Aquamarine', id: '#7FFFD4' },
					{ label: 'Azure', id: '#F0FFFF' },
					{ label: 'Beige', id: '#F5F5DC' },
				]}
			/>
			</FormControl>
		</StyletronProvider>
	));
