import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import SliderExample from './SliderExample';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-sidebar-' });
import { withKnobs } from '@storybook/addon-knobs';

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
