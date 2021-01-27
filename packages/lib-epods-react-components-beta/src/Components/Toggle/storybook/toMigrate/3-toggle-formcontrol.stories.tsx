import React from 'react';
import { storiesOf } from '@storybook/react';
import { FormControl } from '../../../Form-control';
import { Toggle } from '../..';

export default {
	title: 'Toggle',
};

//let expanded = false;
storiesOf('Form/Toggle', module).add('Formcontrol', () => {
	const [checked, setChecked] = React.useState(true);
	return (
		<FormControl label={'label'} caption={'caption'}>
			<Toggle error checked={checked} onChange={e => setChecked(e.target.checked)}>
				label
			</Toggle>
		</FormControl>
	);
});
