import React, { useState } from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import SliderExample from '../../Examples/SliderExample';
import { engine } from '../../0-Welcome.stories';
import { withKnobs, text, boolean, number, array } from '@storybook/addon-knobs';

export default {
	title: 'Slider',
	decorators: [withKnobs],
};
storiesOf('Slider', module).add('Basic Slider Base', () => {
	return (
		<StyletronProvider value={engine}>
			<SliderExample min={0} max={100} value={[30]} sliderType={true} />
		</StyletronProvider>
	);
});
