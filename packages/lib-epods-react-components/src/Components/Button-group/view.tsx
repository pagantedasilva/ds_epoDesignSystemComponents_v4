import React from 'react';
import { ButtonGroup } from 'baseui/button-group';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';

import { mergeOverrides } from 'baseui';
import { useStyletron } from '../../Themes';
import { ISmartProps as ButtonProps } from '../Button/types';
import { lastButtonStyles, firstButtonStyles, buttonBaseStyles } from './styles';

type ButtonThemeProp = ButtonProps['theme'];
type ButtonGroupItemShapeProp = 'first' | 'middle' | 'last';

export const ButtonGroupThemeContext = React.createContext<ButtonThemeProp>(undefined);
export const ButtonGroupItemShapeContext = React.createContext<ButtonGroupItemShapeProp | undefined>(undefined);

export const View = (props: IDummyProps) => {
	const { children, overrides, ...rest } = props;
	const [css] = useStyletron();

	return (
		<ButtonGroup
			{...rest}
			//ref={ref} //TODO: check with future versions
			overrides={overrides ? mergeOverrides(customOverrides(props), overrides as any) : customOverrides(props)}
		>
			{React.Children.map(children, (item, index) => {
				if (!props.shape || props.shape === 'default') {
					if (index === 0) {
						return React.cloneElement(item as any, {
							...children?.props,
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
		</ButtonGroup>
	);
};
