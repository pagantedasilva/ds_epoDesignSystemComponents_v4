import React from 'react';
import { Tag } from 'baseui/tag';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { useStyletron } from '../../Themes';
import { mergeOverrides } from 'baseui';
//import './theme/tag.css'
//import GlobalStyle from './theme/globalSytles';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	//need css var to use the theme properly
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [css, theme]: any = useStyletron();

	const {
		variant = 'solid',
		hoverColor,
		activeColor,
		actionHoverColor,
		actionActiveColor,
		actionIconColor,
		overrides,
		...rest
	} = props;

	const _hoverColor = !hoverColor && actionHoverColor ? actionHoverColor : hoverColor;
	const _activeColor = !activeColor && actionActiveColor ? actionActiveColor : activeColor;

	const dataEpoAttr = 'epo-tag';
	const HTMLAttrs = getHTMLAttributes(props);
	const defaultColors = {
		customColor:
			props.variant === 'outlined'
				? props.customColor || theme.tag.tagOutlinedBaseColor
				: props.customColor || theme.tag.tagBaseColor,
		textColor: props.textColor || theme.tag.tagTextDefaultColor,
		actionIconColor: props.actionIconColor || props.textColor || theme.tag.tagIconDefaultColor,
		hoverColor:
			props.variant === 'outlined'
				? _hoverColor || theme.tag.tagOutlinedHoverDefaultColor
				: _hoverColor || theme.tag.tagActionHoverDefaultColor,
		activeColor:
			props.variant === 'outlined'
				? _activeColor || theme.tag.tagOutlinedActionActiveDefaultColor
				: _activeColor || theme.tag.tagActionActiveDefaultColor,
	};
	return (
		<>
		{/* <GlobalStyle /> */}
		<Tag
			variant={variant}
			//kind="neutral"
			ref={ref}
			title={props.title}
			overrides={
				overrides
					? mergeOverrides(
							customOverrides(
								{
									...props,
									...defaultColors,
								},
								HTMLAttrs.dataProps,
								HTMLAttrs.ariaProps,
								dataEpoAttr,
								theme,
							) as any,
							overrides as any,
					  )
					: (customOverrides(
							{
								...props,
								...defaultColors,
							},
							HTMLAttrs.dataProps,
							HTMLAttrs.ariaProps,
							dataEpoAttr,
							theme,
					  ) as any)
			}
			{...rest}
		>
			{props.children}
		</Tag>
		</>
	);
});
