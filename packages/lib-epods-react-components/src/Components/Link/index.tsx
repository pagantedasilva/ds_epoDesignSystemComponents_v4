import React from 'react';
import { ISmartProps } from './types';
//import { View } from './view';
import { iconStyles, iconBeforeStyles, iconAfterStyles, StyledLink, linkStyles } from './styles';
import { IDummyProps } from './types';
import { MIcon } from '../Icon';
import { styled, useStyletron } from '../../Themes';
import { ComponentWithAs } from '../../Utilities/types/As';
import { StyleObject, StyletronComponent } from 'styletron-react';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { itemStyles, StyledLinkAsButton } from './view';

export type LinkProps = ISmartProps & any;

// export const Link = (props: ISmartProps) => {
// 	return <View {...props} />;
// };

const _Link: ComponentWithAs<any, ISmartProps> = props => {
	const { iconAfter, iconBefore, tabIndex = 0, as = 'a', ...rest } = props;
	const [css, theme]: any = useStyletron();
	const Component: StyletronComponent<any> =
		as === 'a'
			? StyledLink
			: as === 'button'
			? StyledLinkAsButton
			: styled<ISmartProps, any, typeof Theme>(as, itemStyles);

	return (
		<Component
			data-epo="epo-link"
			part="epo-link"
			tabIndex={tabIndex}
			{...rest}
			ref={props['root-ref']}
			{...getBaseCustomProps(props)}
		>
			{props.iconBefore && (
				<MIcon
					icon={props.iconBefore}
					className={css({ ...iconBeforeStyles(props, theme), ...iconStyles(props, theme) })}
				/>
			)}
			{props.children}
			{props.iconAfter && (
				<MIcon
					icon={props.iconAfter}
					className={css({ ...iconAfterStyles(props, theme), ...iconStyles(props, theme) })}
				/>
			)}
		</Component>
	);
};

export const Link = React.forwardRef((props: ISmartProps & { as?: any }, ref: any) => (
	<_Link {...props} root-ref={ref}>
		{props.children}
	</_Link>
));
