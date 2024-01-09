import { mergeOverrides } from 'baseui';
import { Input } from 'baseui/input';
import React, { ReactNode } from 'react';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { MIcon } from '../Icon';
import { overrides as customOverrides } from './overrides';
import { IDummyProps } from './types';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const HTMLAttrs = getHTMLAttributes(props);
	const { overrides, size = 'default', ...rest } = props;

	const _iconSize =
		props.size === 'large' ? 'var(--epods--button-large-icon-size)' : 'var(--epods--button-default-icon-size)';

	const IconEnhancer = (icon: ReactNode) => {
		return (
			<MIcon
				icon={icon}
				size={_iconSize}
				color={props.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)'}
				aria-hidden="true"
				focusable={false}
			/>
		);
	};

	return (
		<Input
			inputRef={ref}
			{...rest}
			size={size}
			overrides={
				overrides
					? mergeOverrides(
							customOverrides(rest, HTMLAttrs.dataProps, HTMLAttrs.ariaProps, HTMLAttrs.rest),
							overrides,
					  )
					: customOverrides(rest, HTMLAttrs.dataProps, HTMLAttrs.ariaProps, HTMLAttrs.rest)
			}
			endEnhancer={props.iconAfter ? IconEnhancer(props.iconAfter) : props.endEnhancer}
			startEnhancer={props.iconBefore ? IconEnhancer(props.iconBefore) : props.startEnhancer}
		/>
	);
});
