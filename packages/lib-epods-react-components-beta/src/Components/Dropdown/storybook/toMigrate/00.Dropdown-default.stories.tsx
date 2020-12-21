import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Dropdown } from '../..';
import { DocDropdown } from '../../doc';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Dropdown',
	component: DocDropdown,
};

const value: any[] = [];

storiesOf('Form/Dropdown', module)
	.add('Dropdown', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '900px', padding: '8px' }}>
				<Dropdown
					data-attr="asdf"
					aria-label="Real label"
					name="name"
					id="id"
					preset={'select'}
					clearable
					value={{ label: 'Aquamarine', id: '#7FFFD4' }}
					options={[
						{ label: 'AntiqueWhite', id: '#FAEBD7' },
						{ label: 'Aqua', id: '#00FFFF' },
						{ label: 'Aquamarine', id: '#7FFFD4' },
						{ label: 'Azure', id: '#F0FFFF' },
						{ label: 'Beige', id: '#F5F5DC' },
					]}
				/>
			</div>
		</StyletronProvider>
	));
