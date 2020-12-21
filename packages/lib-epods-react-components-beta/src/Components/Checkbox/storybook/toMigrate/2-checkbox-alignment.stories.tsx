import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Checkbox } from '../..';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Checkbox',
	component: Checkbox,
};

storiesOf('Form/Checkbox', module).add('Checkbox alignment', () => (
	<StyletronProvider value={engine}>
		<div style={{ width: '40%' }}>
			<div style={{ display: 'flex', alignItems: 'end', flexDirection: 'column', width: '250px' }}>
				<Checkbox labelPlacement="left">Checkbox</Checkbox>
				<Checkbox labelPlacement="left">Checkbox 002</Checkbox>
				<Checkbox labelPlacement="left">CB</Checkbox>
			</div>
		</div>
	</StyletronProvider>
));
