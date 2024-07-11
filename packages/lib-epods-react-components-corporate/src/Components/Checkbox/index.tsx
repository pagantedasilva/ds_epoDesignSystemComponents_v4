import { Checkbox as BaseCheckbox } from '@epo/epods-react-components-neutral/src/Components/Checkbox';
import React from 'react';
import { checkboxOverrides } from './overrides';
import { CheckboxProps } from './types';

export const Checkbox = React.forwardRef((props: CheckboxProps, ref) => {
	const { children, ...rest } = props;

	return (
		<BaseCheckbox {...rest} ref={ref} overrides={checkboxOverrides(props)}>
			{children}
		</BaseCheckbox>
	);
});
