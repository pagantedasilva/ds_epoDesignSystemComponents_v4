import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import SliderExample from './SliderExample';
import { engine } from './1-basicSlider-base.stories';
import { withKnobs } from '@storybook/addon-knobs';

export default {
	title: 'Slider',
	decorators: [withKnobs],
};
storiesOf('Form/Slider/Examples', module).add('Slider range type circle', () => {
	return (
		<StyletronProvider value={engine}>
			<SliderExample min={0} max={100} value={[25, 75]} sliderType={'circle'} />
		</StyletronProvider>
	);
});
