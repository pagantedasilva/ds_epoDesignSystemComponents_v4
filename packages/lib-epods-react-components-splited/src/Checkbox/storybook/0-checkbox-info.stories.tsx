import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Checkbox, StatefulCheckbox } from '..';
import { DocCheckbox } from '../doc';
import { engine } from './1-checkbox-base.stories';
//import  '../../../build/Css-framework-base/'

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
				<Checkbox tabIndex={10}>Checkbox</Checkbox>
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
				<Checkbox tabIndex={1}>Checkbox</Checkbox>
				<Checkbox tabIndex={3} checked>
					Checkbox
				</Checkbox>
				<Checkbox tabIndex={2} isIndeterminate>
					Checkbox
				</Checkbox>
				<Checkbox disabled>Checkbox</Checkbox>
				<Checkbox disabled checked>
					Checkbox
				</Checkbox>
				<Checkbox disabled isIndeterminate>
					Checkbox
				</Checkbox>
				<Checkbox tabIndex={5} error>
					Checkbox
				</Checkbox>
				<Checkbox tabIndex={4} positive>
					Checkbox
				</Checkbox>
				<StatefulCheckbox 
                	initialState={{checked: true, isIndeterminate: false}}>
					Checkbox
				</StatefulCheckbox>
			</div>
		</StyletronProvider>
	));
