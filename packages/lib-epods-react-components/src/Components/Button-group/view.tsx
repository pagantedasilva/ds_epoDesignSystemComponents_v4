import React from 'react';
import { ButtonGroup } from 'baseui/button-group';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';

import { mergeOverrides } from 'baseui';
import { firstButtonStyles, buttonBaseStyles, lastButtonStyles } from './styles';
import { useStyletron } from '../../Themes';
import { ISmartProps as ButtonProps } from '../Button/types';

type ButtonThemeProp = ButtonProps['theme'];
type ButtonGroupItemShapeProp = 'first' | 'middle' | 'last';

export const ButtonGroupThemeContext = React.createContext<ButtonThemeProp>(undefined);
export const ButtonGroupItemShapeContext = React.createContext<ButtonGroupItemShapeProp | undefined>(undefined);

export const View = (props: IDummyProps) => {
	const { children, overrides, ...rest } = props;
	const dataEpoAttr = 'buttongroup';
	const HTMLAttrs = getHTMLAttributes(props);
	const [css] = useStyletron();

	return (
		<ButtonGroupThemeContext.Provider value={props.theme}>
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
				{React.Children.map(children, (item, index) => {
					if (!props.shape || props.shape === 'default') {
						if (index === 0) {
							return (
								<ButtonGroupItemShapeContext.Provider value="first">
									{React.cloneElement(item, {
										...children.props,
										className: css(firstButtonStyles),
									})}
								</ButtonGroupItemShapeContext.Provider>
							);
						}
						if (index === React.Children.toArray(props.children).length - 1) {
							return (
								<ButtonGroupItemShapeContext.Provider value="last">
									{React.cloneElement(item, {
										...children.props,
										className: css(lastButtonStyles),
									})}
								</ButtonGroupItemShapeContext.Provider>
							);
						}
					}

					return (
						<ButtonGroupItemShapeContext.Provider value="middle">
							{React.cloneElement(item, {
								...children.props,
								className: css(buttonBaseStyles),
							})}
						</ButtonGroupItemShapeContext.Provider>
					);
				})}
			</ButtonGroup>
		</ButtonGroupThemeContext.Provider>
	);
};
