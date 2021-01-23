import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { Skeleton } from '../../';

export default {
	title: 'Skeleton',
};
storiesOf('Overlays/Skeleton', module).add('Skeleton border radius', () => {
	return (
		<StyletronProvider value={engine}>
			<Skeleton borderRadius="20px" height="100px" width="200px" />
		</StyletronProvider>
	);
});
