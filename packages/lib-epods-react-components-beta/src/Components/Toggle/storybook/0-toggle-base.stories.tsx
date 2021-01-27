import React from 'react';
import { storiesOf } from '@storybook/react';
import { Toggle } from '..';

export default {
	title: 'Toggle',
};

storiesOf('Form/Toggle', module).add('Toggle base', () => {
	const [checked, setChecked] = React.useState(true);
	return (
		<Toggle checked={checked} onChange={e => setChecked(e.target.checked)}>
			label
		</Toggle>
	);
});
