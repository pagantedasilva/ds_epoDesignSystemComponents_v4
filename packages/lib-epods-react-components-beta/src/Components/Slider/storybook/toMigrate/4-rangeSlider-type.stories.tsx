import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import SliderExample from './SliderExample';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Slider',
	decorators: [],
};
storiesOf('Form/Slider', module).add('Slider range type circle', () => {
	return (
		<StyletronProvider value={engine}>
			<SliderExample min={0} max={100} value={[25, 75]} sliderType={'circle'} />
		</StyletronProvider>
	);
});
