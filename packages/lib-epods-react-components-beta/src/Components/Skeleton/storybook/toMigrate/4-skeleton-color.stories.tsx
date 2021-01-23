import React from 'react';
import { storiesOf } from '@storybook/react';


import { Skeleton } from '../../';

export default {
	title: 'Skeleton',
};
storiesOf('Overlays/Skeleton', module).add('Skeleton color', () => {
	return (
		<>
			<Skeleton backgroundColor="lightblue" height="100px" width="200px" />
		</>
	);
});
