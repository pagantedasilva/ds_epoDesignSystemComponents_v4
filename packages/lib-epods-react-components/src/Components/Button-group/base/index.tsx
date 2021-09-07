import React from 'react';
import { ButtonGroup as BaseUiButtonGroup } from 'baseui/button-group';
import { IDummyProps } from '../types';
import { useStyletron } from '../../../Themes';
import { lastButtonStyles, firstButtonStyles, buttonBaseStyles } from '../styles';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

const BaseComponentButtonGroup = React.forwardRef((props: IDummyProps, ref: any) => {
	const { children, ...rest } = props;
	const [css] = useStyletron();

	return (
		<BaseUiButtonGroup {...rest}>
			{React.Children.map(children, (item, index) => {
				if (!props.shape || props.shape === 'default') {
					if (index === 0) {
						return React.cloneElement(item as any, {
							...children?.props,
							tabIndex: 0,
							className: css(firstButtonStyles),
						});
					}
					if (index === React.Children.toArray(props.children).length - 1) {
						return React.cloneElement(item, {
							...children.props,
							tabIndex: 0,
							className: css(lastButtonStyles),
						});
					}
				}
				return React.cloneElement(item, {
					...children.props,
					tabIndex: 1,
					className: css(buttonBaseStyles),
				});
			})}
		</BaseUiButtonGroup>
	);
});

export const ButtonGroup = withOverrides(BaseComponentButtonGroup, BaseComponentStyling as any);
