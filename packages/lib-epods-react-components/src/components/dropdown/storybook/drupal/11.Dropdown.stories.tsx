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

const beforeOptions = (color: string) => {
	return {
		marginRight: '8px',
		height: '16px',
		width: '16px',
		borderRadius: '4px',
		display: 'inline-block',
		backgroundColor: color,
		border: '1px solid #999',
	};
};

storiesOf('Form/Dropdown/Drupal', module).add('status', () => (
		<StyletronProvider value={engine}>
			<EpoDropdown
				preset={'select'}
				positive={true}
				options={[
					{ label: 'AntiqueWhite', id: '#FAEBD7' },
					{ label: 'Aqua', id: '#00FFFF' },
					{ label: 'Aquamarine', id: '#7FFFD4' },
					{ label: 'Azure', id: '#F0FFFF' },
					{ label: 'Beige', id: '#F5F5DC' },
				]}
			/>
			<br />
			<EpoDropdown
				preset={'select'}
				error={true}
				options={[
					{ label: 'AntiqueWhite', id: '#FAEBD7' },
					{ label: 'Aqua', id: '#00FFFF' },
					{ label: 'Aquamarine', id: '#7FFFD4' },
					{ label: 'Azure', id: '#F0FFFF' },
					{ label: 'Beige', id: '#F5F5DC' },
				]}
			/>
			<br />
			<EpoDropdown
				preset={'select'}
				disabled
				options={[
					{ label: 'AntiqueWhite', id: '#FAEBD7' },
					{ label: 'Aqua', id: '#00FFFF' },
					{ label: 'Aquamarine', id: '#7FFFD4' },
					{ label: 'Azure', id: '#F0FFFF' },
					{ label: 'Beige', id: '#F5F5DC' },
				]}
			/>
		</StyletronProvider>
	));
