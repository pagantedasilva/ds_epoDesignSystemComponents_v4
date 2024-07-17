import React from 'react';

import { Input as BaseInput } from '@epo/epods-react-components-neutral/src/Components/Input';
import { InputProps } from './types';
import { rootStyles, inputStyles } from './styles';

export const Input = React.forwardRef((props: InputProps & { onlyIcon?: boolean }, ref) => {
	const { children, disableFocusRing, ...rest } = props;

	return (
		<BaseInput
			{...rest}
			ref={ref}
			disableFocusRing={disableFocusRing}
			overrides={{
				Root: {
					style: ({ $isFocused, $disabled }) => {
						return { ...rootStyles({ $isFocused, $disabled, disableFocusRing }) };
					},
				},
				Input: { style: { ...inputStyles } },
			}}
		>
			{!props.onlyIcon && children}
		</BaseInput>
	);
});
