import React from 'react';
import { storiesOf } from '@storybook/react';

import SliderExample from './SliderExample';


export default {
	title: 'toMigrate/Slider',
	decorators: [],
};
storiesOf('ToMigrate/Form/Slider', module).add('Slider range type circle', () => {
	return (
		<>
			<SliderExample min={0} max={100} value={[25, 75]} sliderType={'circle'} />
		</>
	);
});
