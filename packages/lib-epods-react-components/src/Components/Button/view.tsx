import { mergeOverrides } from 'baseui';
import { Button } from 'baseui/button';
import { Overrides } from 'baseui/overrides';
import React from 'react';
import { useStyletron } from '../../Themes';
import { MIcon } from '../Icon';
import { overrides as customOverrides } from './overrides';
import { IDummyProps } from './types';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const newProps = { ...props };
	const {
		shape = 'default',
		size = 'default',
		iconAfter = undefined,
		iconBefore = undefined,
		overrides,
		// groupPosition,
		// parentTheme,
		// buttongroupShape,
		ellipsis,
		// hideLabel,
		...rest
	} = props;
	const [css] = useStyletron();
	console.log('props', props);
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
			startEnhancer={props.iconBefore ? <MIcon icon={props.iconBefore} size={_iconSize} /> : props.startEnhancer}
			endEnhancer={props.iconAfter ? <MIcon icon={props.iconAfter} size={_iconSize} /> : props.endEnhancer}
			overrides={
				overrides
					? mergeOverrides(
							customOverrides(
								props,
								newProps,
								!!props.children, // || !!props.text,
								ariaChecked,
							) as Overrides<any>,
							overrides as Overrides<any>,
					  )
					: (customOverrides(
							props,
							newProps,
							!!props.children, //|| !!props.text,
							ariaChecked,
					  ) as Overrides<any>)
			}
			ref={ref}
		>
			{props.ellipsis ? (
				<div
					className={css({
						flexGrow: '1',
						overflow: 'hidden',
						whiteSpace: 'nowrap',
						textOverflow: 'ellipsis',
					})}
				>
					{props.children} {/* {!props.hideLabel && props.children} {!props.hideLabel && props.text} */}
				</div>
			) : (
				<>
					{props.children}
					{/* {!props.hideLabel && props.children} {!props.hideLabel && props.text} */}
				</>
			)}
		</Button>
	);
});
