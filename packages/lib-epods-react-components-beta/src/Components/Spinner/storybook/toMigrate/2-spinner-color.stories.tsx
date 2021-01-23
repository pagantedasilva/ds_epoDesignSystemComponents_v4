import React from 'react';
import { storiesOf } from '@storybook/react';

import { Spinner } from '../../';


export default {
	title: 'Slider',
};
storiesOf('Overlays/Spinner', module).add('Slider color', () => {
	return (
		<>
			<Spinner color="red" />
		</>
	);
});
