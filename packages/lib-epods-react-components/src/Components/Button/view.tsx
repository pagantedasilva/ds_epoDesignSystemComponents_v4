import React from 'react';
import { Button } from 'baseui/button';
import { MIcon } from '../Icon';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { mergeOverrides } from 'baseui';
import { Overrides } from 'baseui/overrides';
import { buttonIconKinds } from './styles';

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
					<MIcon
						style={buttonIconKinds(props, props.isSelected || false, false)}
						icon={props.iconBefore}
						size="1.8rem"
					/>
				) : (
					props.startEnhancer
				)
			}
			endEnhancer={
				props.iconAfter ? (
					<MIcon
						style={buttonIconKinds(props, props.isSelected || false, false)}
						icon={props.iconAfter}
						size="1.8rem"
					/>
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
								HTMLAttrs.dataProps,
								HTMLAttrs.ariaProps,
								!!props.children,
								ariaChecked,
							) as Overrides<any>,
							overrides as Overrides<any>,
					  )
					: (customOverrides(
							props,
							newProps,
							HTMLAttrs.dataProps,
							HTMLAttrs.ariaProps,
							!!props.children,
							ariaChecked,
					  ) as Overrides<any>)
			}
			ref={ref}
		>
			{props.children} {props.text}
		</Button>
	);
});
