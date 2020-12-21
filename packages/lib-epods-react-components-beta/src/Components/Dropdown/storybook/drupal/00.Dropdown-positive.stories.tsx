import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { object } from '@storybook/addon-knobs';
import { Dropdown } from '../../';
import { DocDropdown } from '../../doc';
import { Client as Styletron } from 'styletron-engine-atomic';
const engine = new Styletron({ prefix: 'epo-dd-positive-' });

export default {
	title: 'Dropdown',
	component: DocDropdown,
};

const value: any[] = [];

storiesOf('Doc|Form', module)
	.add('Dropdown positive', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '900px', padding: '8px' }}>
				<Dropdown
					aria-label="Real label"
					clearable
					placeholder="Placeholder..."
					options={[
						{ label: 'AntiqueWhite', id: '#FAEBD7' },
						{ label: 'Aqua', id: '#00FFFF' },
						{ label: 'Aquamarine', id: '#7FFFD4' },
						{ label: 'Azure', id: '#F0FFFF' },
						{ label: 'Beige', id: '#F5F5DC' },
					]}
					positive
				/>
			</div>
		</StyletronProvider>
	));
