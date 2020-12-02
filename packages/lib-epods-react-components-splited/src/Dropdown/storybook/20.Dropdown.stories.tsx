import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Dropdown } from '../';
import { DocDropdown } from '../doc';
import { engine } from './00.Dropdown.stories';

export default {
	title: 'Playground/Form/Dropdown/Examples',
	component: DocDropdown,
};

const value: any[] = [];

storiesOf('Form/Dropdown', module).add('Dropdown status', () => (
	<StyletronProvider value={engine}>
		<Dropdown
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
			positive={true}
		/>
		<br />
		<Dropdown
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
			error={true}
		/>
		<br />
		<Dropdown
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
			disabled
		/>
		<br />
		<Dropdown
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
