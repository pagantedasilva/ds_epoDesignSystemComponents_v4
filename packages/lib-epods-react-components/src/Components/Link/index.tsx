import React from 'react';
import { ISmartProps } from './types';
import { iconStyles, iconBeforeStyles, iconAfterStyles, StyledLink } from './styles';
import { MIcon } from '../Icon';
import { styled, useStyletron } from '../../Themes';
import { ComponentWithAs } from '../../Utilities/types/As';
import { StyletronComponent } from 'styletron-react';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { StyledLinkAsButton } from './view';
import * as meta from '../../meta-data.json';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { BaseProvider } from '../../Themes';

import { linkStyles } from './styles';
import { StyleObject } from 'styletron-react';

export type LinkProps = ISmartProps & any;

const _Link: ComponentWithAs<any, ISmartProps> = props => {
	const { iconAfter, iconBefore, tabIndex = 0, as = 'a', size, ...rest } = props;
	const [css, theme]: any = useStyletron();
	const Component: StyletronComponent<any> =
		as === 'a'
			? StyledLink
			: as === 'button'
			? StyledLinkAsButton
			: StyledElementWithCustomStyle({ element: as, size, theme });

	return (
		<Component
			data-epo={`epo-link-${meta.version}`}
			part={`epo-link-${meta.version}`}
			tabIndex={tabIndex}
			{...rest}
			ref={props['root-ref']}
			{...getBaseCustomProps(props)}
			size={size}
		>
			{props.iconBefore && (
				<MIcon
					icon={props.iconBefore}
					size={size}
					className={css({ ...iconBeforeStyles(props, theme), ...iconStyles(props, theme) })}
					aria-hidden="true"
					focusable={false}
				/>
			)}
			{props.children}
			{props.iconAfter && (
				<MIcon
					icon={props.iconAfter} //TODO: review v3.0 :: check disabled icons (before and after)
					size={size}
					className={css({
						...iconAfterStyles(props, theme),
						...iconStyles({ ...props, disabled: props.disabled }, theme),
					})}
					aria-hidden="true"
					focusable={false}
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

export const TestLink = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Link {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
