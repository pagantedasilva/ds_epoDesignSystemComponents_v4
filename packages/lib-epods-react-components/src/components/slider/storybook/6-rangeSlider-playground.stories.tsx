import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import SliderExample from './SliderExample';
import { engine } from './1-basicSlider-base.stories';
import { withKnobs, boolean, number } from '@storybook/addon-knobs';
import { Icon } from '../../..';

export default {
	title: 'Slider',
	decorators: [withKnobs],
};
storiesOf('Slider', module)
	.addParameters({
		info: { disable: false, propTables: [SliderExample], inline: true },
	})
	.add('Range Slider Playground', () => {
		return (
			<StyletronProvider value={engine}>
				<SliderExample
					value={[number('Min Value', 25), number('Max Value', 75)]}
					min={number('min', 0)}
					max={number('max', 100)}
					sliderType={boolean('Slider type', true)}
					allowed={boolean('allowed', true)}
					displayMode={number('mode', 0)}
					denied={<Icon icon="warning" />}
				/>
			</StyletronProvider>
		);
	});
