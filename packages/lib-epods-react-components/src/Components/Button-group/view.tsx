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
	const { item, childrenProps, disableKeyboardSupport = false, dataKey, ...rest } = props;

	const focusNextElement = (e: any, dataKey: any) => {
		const findButtonGroup: any = (target: any, loop: number) => {
			const limitParents = 2;
			if (loop <= limitParents) {
				if (target.parentElement.getAttribute('data-epo') == 'buttongroup') {
					return target.parentElement;
				} else {
					return findButtonGroup(target.parentElement, loop++);
				}
			}
			return null;
		};

		let _buttongroupTarget = findButtonGroup(e.target, 0);

		if (_buttongroupTarget) {
			let newPosition = 0;
			let focussableElements;
			switch (e.key) {
				case 'ArrowRight':
					newPosition = (+dataKey + 1) % _buttongroupTarget.childNodes.length;
					focussableElements = '[data-key="' + newPosition + '"]';
					_buttongroupTarget.querySelector(focussableElements).focus();
					break;
				case 'ArrowLeft':
					newPosition = dataKey == 0 ? _buttongroupTarget.childNodes.length - 1 : +dataKey - 1;
					focussableElements = '[data-key="' + newPosition + '"]';
					_buttongroupTarget.querySelector(focussableElements).focus();
					break;
			}
		}
	};

	const propsElement = disableKeyboardSupport
		? {
				...childrenProps,
				...item?.props,
				'data-key': dataKey,
				...rest,
		  }
		: {
				...childrenProps,
				...item?.props,
				'data-key': dataKey,
				onKeyUp: (e: any) => focusNextElement(e, dataKey),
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
			{/* <FocusScope> */}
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
						key={index}
						dataKey={index}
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
			{/* </FocusScope> */}
		</ButtonGroup>
	);
};
function _sizeMiniWidth(props: IDummyProps) {
	throw new Error('Function not implemented.');
}
