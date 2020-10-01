import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import SliderExample from './SliderExample';
import { engine } from './1-basicSlider-base.stories';
import { withKnobs, boolean, number, text } from '@storybook/addon-knobs';
import { Slider } from '..';
import { Icon } from 'components/icon/view';

export default {
	title: 'Slider',
	decorators: [withKnobs],
};
storiesOf('Playground|Form/Slider', module)
	.addParameters({
		info: { disable: false, propTables: [SliderExample], inline: true },
	})
	.add('Range slider playground', () => {
		return (
			<StyletronProvider value={engine}>
				<Slider
					value={[number('Min value', 25), number('Max value', 75)]}
					min={number('min', 0)}
					max={number('max', 100)}
					sliderType={text('sliderType', 'circle') as any}
				/>
			</StyletronProvider>
		);
	});
