import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import ToggleExample from '../../Examples/ToggleExample';

import { engine } from '../../0-Welcome.stories';

export default {
	title: 'Checkbox',
};

//let expanded = false;
storiesOf('Checkbox', module).add('Checkbox Base', () => (
	<StyletronProvider value={engine}>
		<div style={{ width: '40%' }}>
			<ToggleExample checkmarkType="checkbox" text="Checkbox" />
			<ToggleExample checkmarkType="checkbox" text="Checkbox" checked />
			<ToggleExample checkmarkType="checkbox" text="Checkbox" isIndeterminate />
			<ToggleExample checkmarkType="checkbox" text="Checkbox" disabled />
			<ToggleExample checkmarkType="checkbox" text="Checkbox" disabled checked />
			<ToggleExample checkmarkType="checkbox" text="Checkbox" disabled isIndeterminate />
			<ToggleExample checkmarkType="checkbox" text="Checkbox" error />
			<ToggleExample checkmarkType="checkbox" text="Checkbox" positive />
			<hr />
			<div style={{ display: 'flex', alignItems: 'end', flexDirection: 'column', width: '250px' }}>
				<ToggleExample checkmarkType="checkbox" text="Checkbox" labelPlacement="left" />
				<br />
				<ToggleExample checkmarkType="checkbox" text="Checkbox 002" labelPlacement="left" />
				<br />
				<ToggleExample checkmarkType="checkbox" text="CB" labelPlacement="left" />
			</div>
		</div>
	</StyletronProvider>
));
