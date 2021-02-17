import React from 'react';
import { ButtonGroup as ButtonGroupWC } from 'baseui/button-group';
import { IDummyProps } from './types';
import { overrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { useStyletron } from '../../Themes';
import { lastButtonStyles, firstButtonStyles, buttonBaseStyles } from './styles';

export const View = (props: IDummyProps) => {
	const { children, labeled, ...rest } = props;
	const dataEpoAttr = 'buttongroup';
	const HTMLAttrs = getHTMLAttributes(props);
	const [css] = useStyletron();

	return (
		<ButtonGroupWC {...rest} overrides={overrides(HTMLAttrs.dataProps, HTMLAttrs.ariaProps, props, dataEpoAttr)}>
			{React.Children.map(children, (item, index) => {
				if (!props.shape || props.shape === 'default') {
					if (index === 0) {
						return React.cloneElement(item, {
							...children.props,
							theme: props.theme,
							tabIndex: 0,
							className: css(firstButtonStyles),
						});
					}
					if (index === React.Children.toArray(props.children).length - 1) {
						return React.cloneElement(item, {
							...children.props,
							theme: props.theme,
							tabIndex: 0,
							className: css(lastButtonStyles),
						});
					}
				}
				return React.cloneElement(item, {
					...children.props,
					shape: props.shape,
					theme: props.theme,
					tabIndex: 0,
					className: css(buttonBaseStyles),
				});
			})}
		</ButtonGroupWC>
	);
};
