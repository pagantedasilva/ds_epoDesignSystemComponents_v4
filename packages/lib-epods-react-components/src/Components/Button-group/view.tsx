import React from 'react';
import { ButtonGroup } from 'baseui/button-group';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { useStyletron } from '../../Themes';
import { lastButtonStyles, firstButtonStyles, buttonBaseStyles } from './styles';
import { mergeOverrides } from 'baseui';
import { FocusScope, useFocusManager } from '@react-aria/focus';
// import { useFocusManager } from '../../Lib/FocusManager';
import { Tooltip } from '../Tooltip';

export const ToolbarButton = (props: any) => {
	let focusManager = useFocusManager();
	const { item, childrenProps, ...rest } = props;

	const onKeyDown = (e: any) => {
		switch (e.key) {
			case 'ArrowRight':
				focusManager && focusManager.focusNext({ wrap: false });
				break;
			case 'ArrowLeft':
				focusManager && focusManager.focusPrevious({ wrap: false });
				break;
		}
	};

	// return <Button {...props} tabIndex={0} onKeyDown={onKeyDown} />;
	return React.cloneElement(item, {
		...childrenProps,
		...item?.props,
		onKeyDown,
		...rest,
	});
};

export const View = (props: IDummyProps) => {
	const { children, overrides, ...rest } = props;
	const dataEpoAttr = 'buttongroup';
	const HTMLAttrs = getHTMLAttributes(props);
	const [css] = useStyletron();
	let focusManager = useFocusManager();

	const onKeyDown = (e: { key: any }) => {
		switch (e.key) {
			case 'ArrowRight':
				focusManager && focusManager.focusNext({ wrap: false });
				break;
			case 'ArrowLeft':
				focusManager && focusManager.focusPrevious({ wrap: false });
				break;
		}
	};

	let shape;
	let buttonClassName;

	return (
		<ButtonGroup
			{...rest}
			//ref={ref} //TODO: check with future versions
			overrides={
				overrides
					? mergeOverrides(
							customOverrides(HTMLAttrs.dataProps, HTMLAttrs.ariaProps, props, dataEpoAttr),
							overrides as any,
					  )
					: customOverrides(HTMLAttrs.dataProps, HTMLAttrs.ariaProps, props, dataEpoAttr)
			}
		>
			<FocusScope>
				{React.Children.map(children, (item, index) => {
					shape = item.props.shape || props.shape || 'square';
					buttonClassName = buttonBaseStyles;

					if (!props.shape || props.shape === 'default') {
						if (index === 0) {
							shape = item.props.shape || props.shape || 'first';
							buttonClassName = firstButtonStyles;

							// return React.cloneElement(item as any, {
							// 	...children?.props,
							// 	...item?.props,
							// 	theme: props.theme,
							// 	tabIndex: 0,
							// 	shape: 'first',
							// 	onKeyDown,
							// 	className:
							// 		props.theme === 'tertiary' || props.theme === 'toggle'
							// 			? `${item?.props?.className} ${css(firstButtonStyles)}`
							// 			: item?.props?.className,
							// });

							// return (
							// 	<ToolbarButton
							// 		item={item}
							// 		childrenProps={children.props}
							// 		shape={item.props.shape || props.shape || 'first'}
							// 		theme={props.theme}
							// 		tabIndex="0"
							// 		className={
							// 			props.theme === 'tertiary' || props.theme === 'toggle'
							// 				? `${item?.props?.className} ${css(firstButtonStyles)}`
							// 				: item?.props?.className
							// 		}
							// 	/>
							// );
						}
						if (index === React.Children.toArray(props.children).length - 1) {
							shape = item.props.shape || props.shape || 'last';
							// return (
							// 	<ToolbarButton
							// 		item={item}
							// 		childrenProps={children.props}
							// 		shape={item.props.shape || props.shape || 'first'}
							// 		theme={props.theme}
							// 		tabIndex="0"
							// 		className={
							// 			props.theme === 'tertiary' || props.theme === 'toggle'
							// 				? `${item?.props?.className} ${css(lastButtonStyles)}`
							// 				: item?.props?.className
							// 		}
							// 	/>
							// );
							// return React.cloneElement(item, {
							// 	...children.props,
							// 	...item?.props,
							// 	shape={item.props.shape || props.shape || 'last'},
							// 	theme: props.theme,
							// 	tabIndex: 0,
							// 	onKeyDown,
							// 	className:
							// 		props.theme === 'tertiary' || props.theme === 'toggle'
							// 			? `${item?.props?.className} ${css(lastButtonStyles)}`
							// 			: item?.props?.className,
							// });
						}
					}
					return (
						<ToolbarButton
							item={item}
							childrenProps={children.props}
							shape={shape}
							theme={props.theme}
							tabIndex="0"
							className={
								props.theme === 'tertiary' || props.theme === 'toggle'
									? `${item?.props?.className} ${css(buttonClassName)}`
									: item?.props?.className
							}
						/>
					);
					// return React.cloneElement(item, {
					// 	...children.props,
					// 	...item?.props,
					// 	shape: props.shape,
					// 	theme: props.theme,
					// 	tabIndex: 0,
					// 	onKeyDown,
					// 	className:
					// 		props.theme === 'tertiary' || props.theme === 'toggle'
					// 			? `${item?.props?.className} ${css(buttonBaseStyles)}`
					// 			: item?.props?.className,
					// });
				})}
			</FocusScope>
		</ButtonGroup>
	);
};
