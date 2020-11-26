import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Dropdown as EpoDropdown } from '../../';
import { DocDropdown } from '../../doc';
import { engine } from '../00.Dropdown.stories';

export default {
	title: 'Select',
	component: DocDropdown,
};

const value: any[] = [];

storiesOf('Form/Dropdown/Drupal', module).add('custom icons', () => (
	<StyletronProvider value={engine}>
		<EpoDropdown
			preset={'creatable'}
			options={[
				{ label: 'AntiqueWhite', id: '#FAEBD7' },
				{ label: 'Aqua', id: '#00FFFF' },
				{ label: 'Aquamarine', id: '#7FFFD4' },
				{ label: 'Azure', id: '#F0FFFF' },
				{ label: 'Beige', id: '#F5F5DC' },
			]}
			icon="chat"
			openOnClick={false}
		/>

		<hr />

		<EpoDropdown
			preset={'creatable'}
			options={[
				{ label: 'AntiqueWhite', id: '#FAEBD7' },
				{ label: 'Aqua', id: '#00FFFF' },
				{ label: 'Aquamarine', id: '#7FFFD4' },
				{ label: 'Azure', id: '#F0FFFF' },
				{ label: 'Beige', id: '#F5F5DC' },
			]}
			iconButton="chat"
		/>
	</StyletronProvider>
));
