import React from 'react';
import ChildrenUtils from 'react-children-utilities';
import { Button as ButtonWC } from 'baseui/button';
import { MIcon } from '../Icon';
import { IDummyProps } from './types';
import { overrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';

type EpoType = IDummyProps;
export const View = (props: EpoType) => {
	const { ...newProps } = { ...props, kind: props.theme };
	const { shape, size, iconAfter, iconBefore, ...rest } = { ...props };
	const childrenText = ChildrenUtils.onlyText(props.children);
	const HTMLAttrs = getHTMLAttributes(props)

	const ariaChecked = props.isSelected
		? props.role === 'radio' || props.role === 'checkbox'
			? { 'aria-checked': 'true' }
			: {}
		: props.role === 'radio' || props.role === 'checkbox'
		? { 'aria-checked': 'false' }
		: {};

	return (
		<ButtonWC
			{...rest}
			startEnhancer={props.iconBefore 
				? <MIcon icon={props.iconBefore} size="18px" title={props.iconBefore} />
				: props.startEnhancer
			}
			endEnhancer={props.iconAfter 
				? <MIcon icon={props.iconAfter} size="18px" title={props.iconBefore} />
				: props.startEnhancer
			}
			overrides={overrides(props, newProps, HTMLAttrs.dataProps, HTMLAttrs.ariaProps, childrenText, ariaChecked) as any}
		>
			{props.children} {props.text}
		</ButtonWC>
	);
};