import React from 'react';
import { Tag } from 'baseui/tag';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { useStyletron } from '../../Themes';
import { mergeOverrides } from 'baseui';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const [, theme]: [any, typeof Theme] = useStyletron();

	const {
		hoverColor,
		activeColor,
		actionHoverColor,
		actionActiveColor,
		actionIconColor,
		overrides,
		theme: themeProp = 'indigo',
		...rest
	} = props;

	const HTMLAttrs = getHTMLAttributes(props);
	const _hoverColor = !hoverColor && actionHoverColor ? actionHoverColor : hoverColor;
	const _activeColor = !activeColor && actionActiveColor ? actionActiveColor : activeColor;

	const defaultColors = {
		customColor: props.customColor,
		textColor: props.textColor,
		actionIconColor: props.actionIconColor || props.textColor,
		hoverColor: _hoverColor,
		activeColor: _activeColor,
	};

	return (
		<>
			<Tag
				ref={ref}
				title={props.title}
				overrides={
					overrides
						? mergeOverrides(
								customOverrides(
									{
										...{ ...props, theme: themeProp },
										...defaultColors,
									},
									HTMLAttrs.dataProps,
									HTMLAttrs.ariaProps,
									theme,
								) as any,
								overrides as any,
						  )
						: (customOverrides(
								{
									...{ ...props, theme: themeProp },
									...defaultColors,
								},
								HTMLAttrs.dataProps,
								HTMLAttrs.ariaProps,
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
