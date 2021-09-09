import React from 'react';
import { Input } from 'baseui/input';
import { MIcon } from '../Icon';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { mergeOverrides } from 'baseui';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const HTMLAttrs = getHTMLAttributes(props);
	const { overrides, warning, ...rest } = props;

	return (
		<Input
			ref={ref}
			{...rest}
			overrides={
				overrides
					? mergeOverrides(
							customOverrides(rest, HTMLAttrs.dataProps, HTMLAttrs.ariaProps, HTMLAttrs.rest),
							overrides as any,
					  )
					: customOverrides(rest, HTMLAttrs.dataProps, HTMLAttrs.ariaProps, HTMLAttrs.rest)
			}
			endEnhancer={
				props.iconAfter && (
					<MIcon
						icon={props.iconAfter}
						size="1.8rem"
						color={
							props.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)'
						}
						aria-hidden="true"
						// @ts-ignore - // TODO: Check with Joao
						focusable="false"
					/>
				)
			}
			startEnhancer={
				props.iconBefore && (
					<MIcon
						icon={props.iconBefore}
						size="1.8rem"
						color={
							props.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)'
						}
					/>
				)
			}
		/>
	);
});
