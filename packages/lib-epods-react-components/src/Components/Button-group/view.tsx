import React from 'react';
import { ButtonGroup } from 'baseui/button-group';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { useStyletron } from '../../Themes';
import { firstButtonStyles, buttonBaseStyles } from './styles';
import { mergeOverrides } from 'baseui';
import * as meta from '../../meta-data.json';

export const ToolbarButton = (props: any) => {
	const { item, childrenProps, disableKeyboardSupport = false, dataKey, ...rest } = props;

	const focusNextElement = (e: any, dataKey: any) => {
		const findButtonGroup: any = (target: any, loop: number) => {
			const limitParents = 2;
			if (loop <= limitParents) {
				if (target.parentElement.getAttribute('data-epo') == `epo-buttongroup-${meta.version}`) {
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
				case 'Tab':
					newPosition = _buttongroupTarget.childNodes.length - 1;
					focussableElements = '[data-key="' + newPosition + '"]';
					_buttongroupTarget.querySelector(focussableElements).focus();
					break;
			}
			if (e.shiftKey && e.key === "Tab") {
				newPosition = 0;
				focussableElements = '[data-key="' + newPosition + '"]';
				_buttongroupTarget.querySelector(focussableElements).focus();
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
				onKeyDownCapture: (e: any) => focusNextElement(e, dataKey),
				...rest,
		  };

	return React.cloneElement(item, propsElement);
};

export const View = (props: IDummyProps) => {
	const { children, overrides, disableKeyboardSupport, ...rest } = props;
	const [css] = useStyletron();
	let shape;
	let buttonClassName;

	return (
		<ButtonGroup
			{...rest}
			//ref={ref} //TODO: check with future versions
			overrides={overrides ? mergeOverrides(customOverrides(props), overrides as any) : customOverrides(props)}
		>
			{/* <FocusScope> */}
			{React.Children.map(children, (item, index) => {
				shape = item.props.shape || props.shape || 'square';
				buttonClassName = buttonBaseStyles(props.theme);

				if (!props.shape || props.shape === 'default') {
					if (index === 0) {
						shape = item.props.shape || props.shape || 'first';
						buttonClassName = firstButtonStyles(props.theme);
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
						theme={props.theme}
						size={props.size}
						tabIndex="0" // TODO - ask Joao
						buttongroupShape={shape}
						className={ `${item?.props?.className} ${css({ ...buttonClassName  })}` }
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
