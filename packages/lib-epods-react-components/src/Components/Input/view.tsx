import React from 'react';
import { Input } from 'baseui/input';
import { MIcon } from '../Icon';
import { IDummyProps } from './types';
import { overrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';

export const View = (props: IDummyProps) => {
	// remove warning from props
	const { warning, ...rest } = props;
	const HTMLAttrs = getHTMLAttributes(rest);
	return (
		<Input
			{...rest}
			overrides={overrides(props, HTMLAttrs.dataProps, HTMLAttrs.ariaProps, HTMLAttrs.rest) as any}
			endEnhancer={
				props.iconAfter && (
					<MIcon
						icon={props.iconAfter}
						size="18px"
						color={props.disabled ? 'var(--epods--color-grey-500)' : 'rgb(11, 12, 12)'}
						aria-hidden="true"
						focusable="false"
					/>
				)
			}
			startEnhancer={
				props.iconBefore && (
					<MIcon
						icon={props.iconBefore}
						size="18px"
						color={props.disabled ? 'var(--epods--color-grey-500)' : 'rgb(11, 12, 12)'}
					/>
				)
			}
		/>
	);
};
