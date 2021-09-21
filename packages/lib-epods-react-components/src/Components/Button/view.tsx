import React from 'react';
import { Button } from 'baseui/button';
import { MIcon } from '../Icon';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { mergeOverrides } from 'baseui';
import { Overrides } from 'baseui/overrides';
import { ButtonGroupItemShapeContext, ButtonGroupThemeContext } from '../Button-group/view';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const parentTheme = React.useContext(ButtonGroupThemeContext);
	const parentItemShape = React.useContext(ButtonGroupItemShapeContext);
	const { ...newProps } = { ...props, theme: props.theme || parentTheme };
	const { iconAfter = undefined, iconBefore = undefined, overrides, ...rest } = props;
	const propsWithDefaults = {
		//shape: parentItemShape || 'default',
		shape: 'default',
		size: 'default',
		...props,
	};
	const HTMLAttrs = getHTMLAttributes(props);
	console.log(newProps.kind);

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
					<MIcon icon={props.iconBefore} aria-hidden={true} size="1.8rem" />
				) : (
					props.startEnhancer
				)
			}
			endEnhancer={
				props.iconAfter ? <MIcon icon={props.iconAfter} aria-hidden={true} size="1.8rem" /> : props.endEnhancer
			}
			overrides={
				overrides
					? mergeOverrides(
							customOverrides(
								propsWithDefaults,
								newProps,
								HTMLAttrs.dataProps,
								HTMLAttrs.ariaProps,
								!!props.children,
								ariaChecked,
								parentTheme,
								parentItemShape
							) as Overrides<any>,
							overrides as Overrides<any>,
					  )
					: (customOverrides(
							propsWithDefaults,
							newProps,
							HTMLAttrs.dataProps,
							HTMLAttrs.ariaProps,
							!!props.children,
							ariaChecked,
						parentTheme,
						parentItemShape
					  ) as Overrides<any>)
			}
			ref={ref}
		>
			{props.children} {props.text}
		</Button>
	);
});
