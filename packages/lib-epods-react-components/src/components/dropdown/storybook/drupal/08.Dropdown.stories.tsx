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

storiesOf('Form/Dropdown/Drupal', module).add('custom based on option info', () => (
		<StyletronProvider value={engine}>
			<EpoDropdown
				preset={'select'}
				itemBefore={true}				
				options={[
					{
						label: 'BAliceBlue',
						id: '#F0F8FF',
						before: <span style={beforeOptions('#F0F8FF')}></span>,
					},
					{
						label: 'AntiqueWhite',
						id: '#FAEBD7',
						before: <span style={beforeOptions('#FAEBD7')}></span>,
					},
					{ label: 'Aqua', id: '#00FFFF', before: <span style={beforeOptions('#00FFFF')}></span> },
					{ label: 'Aquamarine', id: '#7FFFD4', before: <span style={beforeOptions('#7FFFD4')}></span> },
					{ label: 'Azure', id: '#F0FFFF', before: <span style={beforeOptions('#F0FFFF')}></span> },
					{ label: 'Beige', id: '#F5F5DC', before: <span style={beforeOptions('#F5F5DC')}></span> },
				]}
			/>
		</StyletronProvider>
	));
