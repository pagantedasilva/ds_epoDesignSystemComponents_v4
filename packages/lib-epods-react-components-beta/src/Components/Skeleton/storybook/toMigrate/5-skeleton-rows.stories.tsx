import React from 'react';
import { storiesOf } from '@storybook/react';


import { Skeleton } from '../../';

export default {
	title: 'Skeleton',
};
storiesOf('Overlays/Skeleton', module).add('Skeleton rows', () => {
	return (
		<>
			<Skeleton rows={3} height="100px" width="200px" />
		</>
	);
});
