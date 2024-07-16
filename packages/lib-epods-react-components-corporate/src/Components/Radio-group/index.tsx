import { RadioGroup as BaseRadioGroup } from '@epo/epods-react-components/src/Components/Radio-group';
import React from 'react';

export const RadioGroup = React.forwardRef((props: any, ref) => {
	const { children, id, ...rest } = props;

	return (
		<>
			<BaseRadioGroup {...rest} id={id} ref={ref}>
				{children}
			</BaseRadioGroup>
		</>
	);
});