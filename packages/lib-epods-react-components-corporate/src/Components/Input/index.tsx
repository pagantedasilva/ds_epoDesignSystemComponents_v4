import React from 'react';

import { Input as BaseInput } from '@epo/epods-react-components-neutral/src/Components/Input';
import { InputProps } from './types';
import { rootStyles, inputStyles } from './styles';

export const Input = React.forwardRef((props: InputProps & { onlyIcon?: boolean }, ref) => {
	const { children, size = 'default', ...rest } = props;

	return (
		<BaseInput
			{...rest}
			ref={ref}
			size={size}
			overrides={{
				Root: {
					style: ({ $isFocused }) => {
						return { ...rootStyles($isFocused) };
					},
				},
				Input: { style: { ...inputStyles } },
			}}
		>
			{!props.onlyIcon && children}
		</BaseInput>
	);
});
