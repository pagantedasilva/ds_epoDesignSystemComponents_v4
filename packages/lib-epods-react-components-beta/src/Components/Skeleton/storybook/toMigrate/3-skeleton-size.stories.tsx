import React from 'react';
import { storiesOf } from '@storybook/react';


import { Skeleton } from '../../';

export default {
	title: 'Skeleton',
};
storiesOf('Overlays/Skeleton', module).add('Skeleton border radius', () => {
	return (
		<>
			<Skeleton borderRadius="20px" height="100px" width="200px" />
		</>
	);
});
