import React from 'react';
import ChildrenUtils from 'react-children-utilities';
import { Button } from 'baseui/button';
import { MIcon } from '../Icon';
import { IDummyProps } from './types';
import { overrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';

export const View = (props: IDummyProps) => {
	const { ...newProps } = { ...props, kind: props.theme };
	const { shape = 'default', size = 'default', iconAfter = undefined, iconBefore = undefined, ...rest } = {
		...props,
	};
	const childrenText = ChildrenUtils.onlyText(props.children);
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
					<MIcon icon={props.iconBefore} size="1.8rem" title={props.iconBefore} />
				) : (
					props.startEnhancer
				)
			}
			endEnhancer={
				props.iconAfter ? (
					<MIcon icon={props.iconAfter} size="1.8rem" title={props.iconBefore} />
				) : (
					props.endEnhancer
				)
			}
			overrides={
				overrides(props, newProps, HTMLAttrs.dataProps, HTMLAttrs.ariaProps, childrenText, ariaChecked) as any
			}
		>
			{props.children} {props.text}
		</Button>
	);
};
