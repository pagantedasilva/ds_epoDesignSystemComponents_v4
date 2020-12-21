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
	.add('Dropdown multi', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '900px', padding: '8px' }}>
				<Dropdown
					aria-label="Real label"
					preset={'multi'}
					placeholder="Placeholder..."
					clearable
					options={[
						{ label: 'AntiqueWhite', id: '#FAEBD7' },
						{ label: 'Aqua', id: '#00FFFF' },
						{ label: 'Aquamarine', id: '#7FFFD4' },
						{ label: 'Azure', id: '#F0FFFF' },
						{ label: 'Beige', id: '#F5F5DC' },
					]}
					badge={true}
				/>
			</div>
		</StyletronProvider>
	));
