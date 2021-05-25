import React from 'react';
import { Button } from 'baseui/button';
import { MIcon } from '../Icon';
import { IDummyProps } from './types';
import { overrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { ...newProps } = { ...props, kind: props.theme };
	const { shape = 'default', size = 'default', iconAfter = undefined, iconBefore = undefined, ...rest } = {
		...props,
	};
	const HTMLAttrs = getHTMLAttributes(props);

	const ariaChecked = props.isSelected
		? props.mode === 'radio' || props.mode === 'checkbox'
			? { 'aria-checked': 'true' }
			: {}
		: props.mode === 'radio' || props.mode === 'checkbox'
		? { 'aria-checked': 'false' }
		: {};

	return (
		<Button
			{...rest}
			startEnhancer={
				props.iconBefore ? (
					<MIcon icon={props.iconBefore} size="18px" title={props.iconBefore} />
				) : (
					props.startEnhancer
				)
			}
			endEnhancer={
				props.iconAfter ? (
					<MIcon icon={props.iconAfter} size="18px" title={props.iconBefore} />
				) : (
					props.endEnhancer
				)
			}
			overrides={
				overrides(
					props,
					newProps,
					HTMLAttrs.dataProps,
					HTMLAttrs.ariaProps,
					!!props.children,
					ariaChecked,
				) as any
			}
			ref={ref}
		>
			{props.children} {props.text}
		</Button>
	);
});
