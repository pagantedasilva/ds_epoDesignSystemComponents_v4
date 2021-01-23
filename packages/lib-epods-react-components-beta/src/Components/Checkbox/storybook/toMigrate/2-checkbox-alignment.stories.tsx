import React from 'react';
import { storiesOf } from '@storybook/react';
import { Checkbox } from '../..';

export default {
	title: 'Checkbox',
	component: Checkbox,
};

storiesOf('Form/Checkbox', module).add('Checkbox alignment', () => (
		<div style={{ width: '40%' }}>
			<div style={{ display: 'flex', alignItems: 'end', flexDirection: 'column', width: '250px' }}>
				<Checkbox labelPlacement="left">Checkbox</Checkbox>
				<Checkbox labelPlacement="left">Checkbox 002</Checkbox>
				<Checkbox labelPlacement="left">CB</Checkbox>
			</div>
		</div>
));
