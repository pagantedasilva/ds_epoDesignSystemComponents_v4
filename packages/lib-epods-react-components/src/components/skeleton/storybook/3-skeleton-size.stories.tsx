import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Skeleton } from '..';
import { engine } from './0-skeleton-info.stories';

export default {
	title: 'Skeleton',
};
storiesOf('Overlays/Skeleton/Examples', module).add('Skeleton border radius', () => {
	return (
		<StyletronProvider value={engine}>
			<Skeleton borderRadius="20px" height="100px" width="200px" />
		</StyletronProvider>
	);
});
