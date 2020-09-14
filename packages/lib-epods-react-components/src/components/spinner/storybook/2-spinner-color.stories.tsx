import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Spinner } from '..';
import { engine } from './0-spinner-info.stories';

export default {
	title: 'Slider',
};
storiesOf('Overlays/Spinner/Examples', module).add('Slider color', () => {
	return (
		<StyletronProvider value={engine}>
			<Spinner color="red" />
		</StyletronProvider>
	);
});
