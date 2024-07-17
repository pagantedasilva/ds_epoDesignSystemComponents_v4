import { Radio } from '@epo/epods-react-components/src/Components/Radio';
import React from 'react';
import { RadioGroupProps } from './types';
import { View } from './view';

export const RadioGroup = React.forwardRef((props: RadioGroupProps, ref: any) => {
	const { children, size, textDisplayMode, ...rest } = props;

	const radioChildren = React.Children.toArray(children).filter(
		(child: any) => React.isValidElement(child) && child.type === Radio,
	);

	const clonedRadioChildren = radioChildren.map((child: any, index: number) =>
		React.cloneElement(child, { size, textDisplayMode, key: index }),
	);

	return (
		<View {...rest} ref={ref}>
			{clonedRadioChildren}
		</View>
	);
});
