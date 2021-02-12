import React from 'react';
import ChildrenUtils from 'react-children-utilities';
import { Button as ButtonWC } from 'baseui/button';
import { buttonIconKinds, ButtonText, ButtonChildrenStyles } from './styles';
import { Icon, MIcon } from '../Icon';
import { IDummyProps } from './types';
import { overrides } from './overrides';
import { useStyletron } from 'baseui';

type EpoType = IDummyProps;
export const View = (props: EpoType) => {
	const isHover = null; // TODO: redo icons
	const { ...newProps } = { ...props, kind: props.theme };
	const { kind, shape, size, iconAfter, iconBefore, ...rest } = { ...props };
	const childrenText = ChildrenUtils.onlyText(props.children);
	const dataProps: any = { ...props };
	const dataAria: any = { ...props };
	const [css, theme] = useStyletron();

	Object.keys(dataProps).map(function(key, _index) {
		if (!key.startsWith('data-')) {
			delete dataProps[key];
		}
	});

	Object.keys(dataAria).map(function(key, _index) {
		if (!key.startsWith('aria-')) {
			delete dataAria[key];
		}
	});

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
				? <MIcon icon={props.iconBefore} size="18px" />
				: props.startEnhancer
			}
			endEnhancer={props.iconAfter 
				? <MIcon icon={props.iconAfter} size="18px" />
				: props.startEnhancer
			}
			overrides={overrides(props, newProps, dataProps, dataAria, childrenText, ariaChecked) as any}
		>
			{props.children} {props.label}
		</ButtonWC>
	);
};