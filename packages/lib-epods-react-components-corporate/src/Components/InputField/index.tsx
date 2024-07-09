import React from 'react';

import { Input as BaseInput } from '@epo/epods-react-components-neutral/src/Components/Input';
import { inputStyles } from './styles';
import { InputProps } from './types';

export const InputField = React.forwardRef((props: InputProps & { onlyIcon?: boolean }, ref) => {
	const { children, size = 'default', ...rest } = props;

	const _inputStyles = inputStyles(props);

	return (
		<BaseInput {...rest} ref={ref} size={size}>
			{!props.onlyIcon && children}
		</BaseInput>
	);
});
