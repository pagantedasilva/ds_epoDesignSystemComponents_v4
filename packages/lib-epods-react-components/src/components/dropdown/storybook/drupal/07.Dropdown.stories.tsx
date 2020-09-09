import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { text, boolean, select, number } from '@storybook/addon-knobs';
import { Dropdown as EpoDropdown, DocDropdown } from '../../../..';
import { engine } from '../00.Dropdown.stories';
import { action } from '@storybook/addon-actions';
import { FormControl, Icon } from 'components/index';

export default {
	title: 'Select',
	component: DocDropdown,
};

const afterOptions = (color: string) => {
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

const beforeOptionsStatus = {
	default: (
		<span style={{ paddingRight: '8px', display: 'flex' }}>
			<Icon icon="check" color="transparent" />
		</span>
	),
	selected: (
		<span style={{ paddingRight: '8px', display: 'flex' }}>
			<Icon icon="check" color="var(--epods--color-primary)" />
		</span>
	),
};

storiesOf('Form/Dropdown/Drupal', module).add('custom', () => (
		<StyletronProvider value={engine}>
			<EpoDropdown
				preset={'select'}			
				options={[
					{
						label: 'BAliceBlue',
						id: '#F0F8FF',
						after: <span style={afterOptions('#F0F8FF')}></span>,
					},
					{
						label: 'AntiqueWhite',
						id: '#FAEBD7',
						after: <span style={afterOptions('#FAEBD7')}></span>,
					},
					{ label: 'Aqua', id: '#00FFFF', after: <span style={afterOptions('#00FFFF')}></span> },
					{ label: 'Aquamarine', id: '#7FFFD4', after: <span style={afterOptions('#7FFFD4')}></span> },
					{ label: 'Azure', id: '#F0FFFF', after: <span style={afterOptions('#F0FFFF')}></span> },
					{ label: 'Beige', id: '#F5F5DC', after: <span style={afterOptions('#F5F5DC')}></span> },
				]}
				itemBefore={beforeOptionsStatus}
			/>
		</StyletronProvider>
	));
