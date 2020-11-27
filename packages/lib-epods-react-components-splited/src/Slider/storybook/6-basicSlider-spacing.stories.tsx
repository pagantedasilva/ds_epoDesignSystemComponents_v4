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
storiesOf('Spacing|Form/Slider', module).add('Slider spacing', () => {
	return (
		<StyletronProvider value={engine}>
			<SliderExample min={0} max={100} value={[30]} spacing="mx-xl" />
		</StyletronProvider>
	);
});
