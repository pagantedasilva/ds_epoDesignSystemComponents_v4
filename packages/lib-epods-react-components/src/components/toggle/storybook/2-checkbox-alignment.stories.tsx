import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Checkbox } from '..';
import { engine } from './1-checkbox-base.stories';

export default {
	title: 'Checkbox',
};

storiesOf('Form/Checkbox', module)
	.addParameters({ info: { disable: true } })
	.add('Checkbox alignment', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '40%' }}>
				<div style={{ display: 'flex', alignItems: 'end', flexDirection: 'column', width: '250px' }}>
					<Checkbox labelPlacement="left">Checkbox</Checkbox>
					<br />
					<Checkbox labelPlacement="left">Checkbox 002</Checkbox>
					<br />
					<Checkbox labelPlacement="left">CB</Checkbox>
				</div>
			</div>
		</StyletronProvider>
	));
