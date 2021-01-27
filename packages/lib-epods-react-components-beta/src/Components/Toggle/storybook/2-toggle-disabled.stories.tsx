import React from 'react';
import { storiesOf } from '@storybook/react';
import { Toggle } from '..';

export default {
	title: 'Toggle',
};

storiesOf('Form/Toggle', module).add('Toggle disabled', () => {
	const [checked, setChecked] = React.useState(true);
	return (
		<>
			<Toggle disabled checked={checked} onChange={e => setChecked(e.target.checked)}>
				label
			</Toggle>
			<Toggle disabled>label</Toggle>
		</>
	);
});
