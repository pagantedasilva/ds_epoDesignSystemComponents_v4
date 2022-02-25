import React from 'react';
import { Button } from 'baseui/button';
import { MIcon } from '../Icon';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { mergeOverrides } from 'baseui';
import { Overrides } from 'baseui/overrides';


/* const withEnhance = (IconComponent: any) => {
	return class WithAuth<P> extends React.Component<P & { size: string }> {
		render() {
			return <IconComponent {...this.props} />;
		}
	};
}; */

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { ...newProps } = { ...props, kind: props.theme };
	const {
		shape = 'default',
		size = 'default',
		iconAfter = undefined,
		iconBefore = undefined,
		overrides,
		groupPosition,
		parentTheme,
		buttongroupShape,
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

	/* const _iconBefore = () => {
		if (props.iconBefore) {
			return (<MIcon icon={props.iconBefore} size={_iconSize} />)
		} else {
			const _i = withEnhance(props.startEnhancer)
			return (<_i {...props} />)
		}
	} */

	return (
		<Button
			{...rest}
			startEnhancer={
				props.iconBefore ? (
					<MIcon icon={props.iconBefore} size={_iconSize} />
				) : (
					props.startEnhancer
				)
			}
			endEnhancer={props.iconAfter ? <MIcon icon={props.iconAfter} size={_iconSize} /> : props.endEnhancer}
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
