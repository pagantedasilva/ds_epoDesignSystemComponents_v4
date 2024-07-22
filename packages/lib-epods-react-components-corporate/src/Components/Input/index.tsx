import React, { Component, ReactComponentElement, ReactElement } from 'react';

import { Input as BaseInput } from '@epo/epods-react-components-neutral/src/Components/Input';
import { InputProps } from './types';
import { rootStyles } from './styles';
import { MIcon } from '@epo/epods-react-components/src/Components/Icon';

export const Input = React.forwardRef((props: InputProps & { onlyIcon?: boolean }, ref) => {
	const { children, disableFocusRing, error, positive, ...rest } = props;

	const visibilityIcon: (visibility: boolean) => JSX.Element = visibility => {
		return (
			<MIcon
				icon={`visibility${visibility ? '' : '_off'}`}
				size="var(--epods--icon-small)"
				color="var(--epods--color-text-button-tertiary-disabled)"
			></MIcon>
		);
	};

	return (
		<BaseInput
			{...rest}
			ref={ref}
			error={error}
			positive={positive}
			disableFocusRing={disableFocusRing}
			size="default"
			overrides={{
				Root: {
					style: ({ $isFocused, $disabled }) => {
						return { ...rootStyles({ $isFocused, $disabled, error, positive, disableFocusRing }) };
					},
				},
				MaskToggleShowIcon: {
					component: () => visibilityIcon(true),
				},
				MaskToggleHideIcon: {
					component: () => visibilityIcon(false),
				},
			}}
		>
			{!props.onlyIcon && children}
		</BaseInput>
	);
});
