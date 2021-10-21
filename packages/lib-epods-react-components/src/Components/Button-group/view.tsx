import React from 'react';
import { ButtonGroup } from 'baseui/button-group';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { useStyletron } from '../../Themes';
import { lastButtonStyles, firstButtonStyles, buttonBaseStyles, sizeMiniWidth } from './styles';
import { mergeOverrides } from 'baseui';

export const View = (props: IDummyProps) => {
	const { children, overrides, ...rest } = props;
	const dataEpoAttr = 'buttongroup';
	const HTMLAttrs = getHTMLAttributes(props);
	const [css] = useStyletron();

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
			{React.Children.map(children, (item, index) => {
				if (!props.shape || props.shape === 'default') {
					if (index === 0) {
						return React.cloneElement(item as any, {
							...children?.props,
							...item?.props,
							theme: props.theme,
							tabIndex: 0,
							className:
								props.theme === 'tertiary' || props.theme === 'toggle'
									? `${item?.props?.className} ${css(firstButtonStyles)}`
									: item?.props?.className,
						});
					}
					if (index === React.Children.toArray(props.children).length - 1) {
						return React.cloneElement(item, {
							...children.props,
							...item?.props,
							theme: props.theme,
							tabIndex: 0,
							className:
								props.theme === 'tertiary' || props.theme === 'toggle'
									? `${item?.props?.className} ${css(lastButtonStyles)}`
									: item?.props?.className,
						});
					}
				}
				return React.cloneElement(item, {
					...children.props,
					...item?.props,
					shape: props.shape,
					theme: props.theme,
					tabIndex: 0,
					className:
						props.theme === 'tertiary' || props.theme === 'toggle'
							? `${item?.props?.className} ${css({
									...buttonBaseStyles,
									...sizeMiniWidth(props, item?.props),
							  })}`
							: `${item?.props?.className} ${css({
									...sizeMiniWidth(props, item?.props),
							  })}`,
				});
			})}
		</ButtonGroup>
	);
};
function _sizeMiniWidth(props: IDummyProps) {
	throw new Error('Function not implemented.');
}

