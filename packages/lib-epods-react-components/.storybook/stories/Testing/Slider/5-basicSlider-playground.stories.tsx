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
storiesOf('Slider', module)
	.addParameters({
		info: { disable: false, propTables: [SliderExample], inline: true },
	})
	.add('Basic Slider Playground', () => {
		return (
			<StyletronProvider value={engine}>
				<SliderExample
					min={number('min', 0)}
					max={number('max', 100)}
					value={[number('value', 30)]}
					sliderType={boolean('Slider type', true)}
				/>
			</StyletronProvider>
		);
	});
