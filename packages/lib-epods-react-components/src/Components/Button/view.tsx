import React from 'react';
import { Button } from 'baseui/button';
import { MIcon } from '../Icon';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { mergeOverrides } from 'baseui';
import { Overrides } from 'baseui/overrides';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { ...newProps } = { ...props, kind: props.theme };
	const {
		shape = 'default',
		size = 'default',
		iconAfter = undefined,
		iconBefore = undefined,
		overrides,
		...rest
	} = props;

	const ariaChecked = props.isSelected
		? props.mode === 'radio' || props.mode === 'checkbox'
			? { 'aria-checked': 'true' }
			: {}
		: props.mode === 'radio' || props.mode === 'checkbox'
		? { 'aria-checked': 'false' }
		: {};

	const _iconSize =
		props.size == 'large' ? 'var(--epods--button-large-icon-size)' : 'var(--epods--button-default-icon-size)';

	return (
		<Button
			{...rest}
			startEnhancer={
				props.iconBefore ? (
					<MIcon icon={props.iconBefore} size={_iconSize} title={props.iconBefore} />
				) : (
					props.startEnhancer
				)
			}
			endEnhancer={
				props.iconAfter ? (
					<MIcon icon={props.iconAfter} size={_iconSize} title={props.iconBefore} />
				) : (
					props.endEnhancer
				)
			}
			overrides={
				overrides
					? mergeOverrides(
							customOverrides(
								props,
								newProps,
								!!props.children || !!props.text,
								ariaChecked,
							) as Overrides<any>,
							overrides as Overrides<any>,
					  )
					: (customOverrides(props, newProps, !!props.children || !!props.text, ariaChecked) as Overrides<
							any
					  >)
			}
			ref={ref}
		>
			{props.children} {props.text}
		</Button>
	);
});
