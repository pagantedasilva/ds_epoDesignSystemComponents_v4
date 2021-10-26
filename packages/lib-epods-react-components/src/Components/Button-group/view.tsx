import React from 'react';
import { ButtonGroup } from 'baseui/button-group';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { useStyletron } from '../../Themes';
import { lastButtonStyles, firstButtonStyles, buttonBaseStyles, sizeMiniWidth } from './styles';
import { mergeOverrides } from 'baseui';
import { FocusScope, useFocusManager } from '@react-aria/focus';
// import { useFocusManager } from '../../Lib/FocusManager';

export const ToolbarButton = (props: any) => {
	let focusManager = useFocusManager();
	const { item, childrenProps, disableKeyboardSupport = false, ...rest } = props;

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

	const propsElement = disableKeyboardSupport
		? {
				...childrenProps,
				...item?.props,
				...rest,
		  }
		: {
				...childrenProps,
				...item?.props,
				onKeyDown,
				...rest,
		  };

	return React.cloneElement(item, propsElement);
};

export const View = (props: IDummyProps) => {
	const { children, overrides, disableKeyboardSupport, ...rest } = props;
	const dataEpoAttr = 'buttongroup';
	const HTMLAttrs = getHTMLAttributes(props);
	const [css] = useStyletron();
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
						}
						if (index === React.Children.toArray(props.children).length - 1) {
							shape = item.props.shape || props.shape || 'last';
						}
					}
					return (
						<ToolbarButton
							item={item}
							childrenProps={children.props}
							shape={shape}
							theme={props.theme}
							size={props.size}
							tabIndex="0" // TODO - ask Joao
							className={
								props.theme === 'tertiary' || props.theme === 'toggle'
									? `${item?.props?.className} ${css({
											...buttonClassName,
											//...sizeMiniWidth(props, item?.props),
									  })}`
									: `${item?.props?.className} ${css({
											//...sizeMiniWidth(props, item?.props),
									  })}`
							}
							disableKeyboardSupport={disableKeyboardSupport}
						/>
					);
				})}
			</FocusScope>
		</ButtonGroup>
	);
};
function _sizeMiniWidth(props: IDummyProps) {
	throw new Error('Function not implemented.');
}

