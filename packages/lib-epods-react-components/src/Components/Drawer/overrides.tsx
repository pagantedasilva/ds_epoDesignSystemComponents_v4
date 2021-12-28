import { drawerBodyStyle, drawerCloseStyles } from './styles';
import React from 'react';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { ISmartProps } from './types';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { CloseIconComponent } from '../../Utilities/utils/Theming';
import * as meta from '../../meta-data.json';

export const overrides = (props: ISmartProps, theme: typeof Theme, css: any) => {
	const HTMLAttrs = getHTMLAttributes(props);
	return {
		Close: {
			component: ({ onClick }: any) => (
				<CloseIconComponent onClick={onClick} style={{ position: 'relative', ...drawerCloseStyles(props) }} />
			),
		},
		DrawerBody: {
			style: ({ $theme }: any) => {
				return {
					...drawerBodyStyle(props, $theme),
				};
			},
			props: {
				'data-epo': `epo-drawer-${meta.version}`,
				part: `epo-drawer-${meta.version}`,
			},
		},
		DrawerContainer: {
			style: () => ({
				boxShadow: '0px 8px 16px 0px rgba(94, 124, 143,0.3)',
				backgroundColor: 'var(--epods--color-bg)',
				zIndex: 'var(--epods--zindex-drawer)' as any,
			}),
		},
		Root: {
			style: {
				zIndex: props.zIndex || ('var(--epods--zindex-modal-backdrop)' as any),
			},
			props: {
				'data-epo': `epo-drawer-${meta.version}`,
				part: `epo-drawer-${meta.version}`,
				id: props.id,
				className: props.className,
				...HTMLAttrs.ariaProps,
				...HTMLAttrs.dataProps,
				...getBaseCustomProps(props),
			},
		},
	};
};
