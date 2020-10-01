import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import SliderExample from './SliderExample';
import { engine } from './1-basicSlider-base.stories';
import { withKnobs, boolean, number } from '@storybook/addon-knobs';

export default {
	title: 'Slider',
	decorators: [withKnobs],
};
storiesOf('Playground|Form/Slider', module)
	.addParameters({
		info: { disable: false, propTables: [SliderExample], inline: true },
	})
	.add('Slider playground', () => {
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
