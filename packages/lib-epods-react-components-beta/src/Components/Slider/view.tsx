import React from 'react';
import { Slider } from 'baseui/slider';
import { IDummyProps } from './types';
import { overrides } from './overrides';

export const View = (props: IDummyProps) => {
	const SliderComponent = () => {
		return <Slider {...props} overrides={overrides(props) as any} />;
	};
	return <SliderComponent />;
};
