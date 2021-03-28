import { drawerCloseStyle, drawerBodyStyle } from './styles';
import { Delete } from 'baseui/icon';
import React from 'react';
import { useStyletron } from 'baseui';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { ISmartProps } from './types';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';

export const overrides = (props: ISmartProps, theme: typeof Theme, css: any) => {
	const HTMLAttrs = getHTMLAttributes(props);
	return {
		Close: {
			component: ({ onClick }: any) => {
				const onKeyPress = (e: any) => {
					const enterOrSpace =
						e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar' || e.which === 13 || e.which === 32;
					if (enterOrSpace) {
						e.preventDefault();
						onClick(e);
					}
				};

				return (
					<div
						role="button"
						className={css(drawerCloseStyle(props, theme))}
						tabIndex={0}
						onClick={onClick}
						onKeyPress={onKeyPress}
						aria-label="Close icon"
					>
						<Delete color="var(--epods--color-grey-950)" />
					</div>
				);
			},
		},
		DrawerBody: {
			style: ({ $theme }: any) => {
				return {
					...drawerBodyStyle(props, $theme),
				};
			},
			props: {
				'data-epo': 'epo-drawer',
			},
		},
		DrawerContainer: {
			style: () => ({
				boxShadow: '0px 8px 16px 0px rgba(94, 124, 143,0.3)',
			}),
		},
		Root: {
			style: {
				zIndex: props.zIndex || 99,
			},
			props: {
				'data-epo': 'epo-drawer',
				id: props.id,
				className: props.className,
				...HTMLAttrs.ariaProps,
				...HTMLAttrs.dataProps,
				...getBaseCustomProps(props),
			},
		},
	};
};
