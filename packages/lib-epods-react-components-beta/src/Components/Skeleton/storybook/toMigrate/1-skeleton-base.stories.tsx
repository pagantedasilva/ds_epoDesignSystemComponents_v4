import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { Skeleton } from '../../';

export default {
	title: 'Skeleton',
};
storiesOf('Overlays/Skeleton', module).add('Skeleton base', () => {
	return (
		<StyletronProvider value={engine}>
			<Skeleton height="100px" width="200px" />
		</StyletronProvider>
	);
});
