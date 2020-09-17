import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { text, boolean, select, number } from '@storybook/addon-knobs';
import { Dropdown as EpoDropdown, DocDropdown } from '../../..';
import { engine } from './00.Dropdown.stories';
import { action } from '@storybook/addon-actions';
import { FormControl } from 'components/index';

export default {
	title: 'Playground/Form/Dropdown/Examples',
	component: DocDropdown,
};

storiesOf('Form/Dropdown/Examples', module).add('Set index', () => (
	<StyletronProvider value={engine}>
		<EpoDropdown
			options={[
				{ text: 'BAliceBlue', value: '#F0F8FF', disabled: true },
				{ text: 'AntiqueWhite', value: '#FAEBD7' },
				{ text: 'Aqua', value: '#00FFFF' },
				{ text: 'Aquamarine', value: '#7FFFD4' },
				{ text: 'Azure', value: '#F0FFFF' },
				{ text: 'Beige', value: '#F5F5DC' },
			]}
			labelKey="text"
			valueKey="value"
			preset={'select'}
		/>
	</StyletronProvider>
));
