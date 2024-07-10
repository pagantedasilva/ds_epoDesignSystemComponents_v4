import React from 'react';
import { FormControl as BaseFormControl } from '@epo/epods-react-components/src/Components/Form-control';
import { FormControlProps } from './types';

export const FormControl = React.forwardRef((props: FormControlProps, ref) => {
	const { helper, children, ...rest } = props;

	return (
		<BaseFormControl caption={helper} {...rest} ref={ref}>
			{children}
		</BaseFormControl>
	);
});
