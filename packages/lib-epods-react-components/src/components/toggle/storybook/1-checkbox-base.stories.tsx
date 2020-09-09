import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Checkbox } from '..';
import { DocCheckbox } from '../doc';
export const engine = new Styletron({ prefix: 'epo-checkbox-' });

export default {
	title: 'Checkbox',
};

storiesOf('Form/Checkbox', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocCheckbox],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			return (
				<Checkbox>Checkbox</Checkbox>
				<Checkbox checked>Checkbox</Checkbox>
				<Checkbox isIndeterminate>Checkbox</Checkbox>
				<Checkbox disabled>Checkbox</Checkbox>
				<Checkbox disabled checked>Checkbox</Checkbox>
				<Checkbox disabled isIndeterminate>Checkbox</Checkbox>
				<Checkbox error>Checkbox</Checkbox>
				<Checkbox positive>Checkbox</Checkbox>
			);
		};`,
		},
	})
	.add('Checkbox info', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '40%' }}>
				<Checkbox>Checkbox</Checkbox>
				<Checkbox checked>Checkbox</Checkbox>
				<Checkbox isIndeterminate>Checkbox</Checkbox>
				<Checkbox disabled>Checkbox</Checkbox>
				<Checkbox disabled checked>
					Checkbox
				</Checkbox>
				<Checkbox disabled isIndeterminate>
					Checkbox
				</Checkbox>
				<Checkbox error>Checkbox</Checkbox>
				<Checkbox positive>Checkbox</Checkbox>
			</div>
		</StyletronProvider>
	));
