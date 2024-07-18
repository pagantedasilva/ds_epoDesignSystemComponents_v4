import React from 'react';

import { Input as BaseInput } from '@epo/epods-react-components-neutral/src/Components/Input';
import { InputProps } from './types';
import { rootStyles, inputStyles } from './styles';
import { MIcon } from '@epo/epods-react-components/src/Components/Icon';

export const Input = React.forwardRef((props: InputProps & { onlyIcon?: boolean }, ref) => {
	const { children, disableFocusRing, error, positive, ...rest } = props;

	return (
		<BaseInput
			{...rest}
			ref={ref}
			error={error}
			positive={positive}
			disableFocusRing={disableFocusRing}
			overrides={{
				Root: {
					style: ({ $isFocused, $disabled }) => {
						return { ...rootStyles({ $isFocused, $disabled, error, positive, disableFocusRing }) };
					},
				},
				Input: { style: { ...inputStyles } },
				MaskToggleShowIcon: {
					component: () => {
						return (
							<MIcon
								icon="visibility"
								size="var(--epods--icon-small)"
								color="var(--epods--color-text-button-tertiary-disabled)"
							></MIcon>
						);
					},
				},
				MaskToggleHideIcon: {
					component: () => {
						return (
							<MIcon
								icon="visibility_off"
								size="var(--epods--icon-small)"
								color="var(--epods--color-text-button-tertiary-disabled)"
							></MIcon>
						);
					},
				},
			}}
		>
			{!props.onlyIcon && children}
		</BaseInput>
	);
});
