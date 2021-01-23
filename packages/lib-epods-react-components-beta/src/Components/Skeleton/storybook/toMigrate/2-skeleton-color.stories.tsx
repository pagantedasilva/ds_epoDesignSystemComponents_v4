import React from 'react';
import { storiesOf } from '@storybook/react';


import { Skeleton } from '../../';

export default {
	title: 'Skeleton',
};
storiesOf('Overlays/Skeleton', module).add('Skeleton animation', () => {
	return (
		<>
			<Skeleton animation height="100px" width="200px" />
		</>
	);
});
