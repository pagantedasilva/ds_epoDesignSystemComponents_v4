import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { text, boolean, select, number } from '@storybook/addon-knobs';
import { Dropdown as EpoDropdown, DocDropdown } from '../../../..';
import { engine } from '../00.Dropdown.stories';
import { action } from '@storybook/addon-actions';
import { FormControl } from 'components/index';

export default {
	title: 'Select',
	component: DocDropdown,
};

const value: any[] = [];

storiesOf('Form/Dropdown/Drupal', module).add('grouped', () => (
		<StyletronProvider value={engine}>
			<EpoDropdown
				preset={'select'}
				options={{
					__ungrouped: [],
					Blueish: [
						{ label: 'AliceBlue', id: '#F0F8FF' },
						{ label: 'Aqua', id: '#00FFFF' },
						{ label: 'Aquamarine', id: '#7FFFD4' },
					],
					Whiteish: [
						{ label: 'AntiqueWhite', id: '#FAEBD7' },
						{ label: 'Azure', id: '#F0FFFF' },
						{ label: 'Beige', id: '#F5F5DC' },
					],
				}}
			/>
		</StyletronProvider>
	));
