import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Checkbox } from '..';
import { DocCheckbox } from '../doc';
import { engine } from './1-checkbox-base.stories';

export default {
	title: 'Checkbox',
};

storiesOf('Doc|Form', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocCheckbox],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			return (
				<Checkbox tabindex={10}>Checkbox</Checkbox>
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
	.add('Checkbox', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '40%' }}>
				<Checkbox tabindex={1}>Checkbox</Checkbox>
				<Checkbox tabindex={3} checked>
					Checkbox
				</Checkbox>
				<Checkbox tabindex={2} isIndeterminate>
					Checkbox
				</Checkbox>
				<Checkbox disabled>Checkbox</Checkbox>
				<Checkbox disabled checked>
					Checkbox
				</Checkbox>
				<Checkbox disabled isIndeterminate>
					Checkbox
				</Checkbox>
				<Checkbox tabindex={5} error>
					Checkbox
				</Checkbox>
				<Checkbox tabindex={4} positive>
					Checkbox
				</Checkbox>
			</div>
		</StyletronProvider>
	));
