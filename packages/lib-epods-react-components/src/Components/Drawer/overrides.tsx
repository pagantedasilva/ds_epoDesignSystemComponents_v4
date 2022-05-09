import { drawerBodyStyle, drawerCloseStyles, drawerContainerStyle } from './styles';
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
		Backdrop: {
			style: () => {
				const _show = props.showBackdrop === false ? { display: 'none' } : {}
				return {
					..._show
				}
			}
		},
		DrawerContainer: {
			style: ({ $theme }: any) => {
				let _shadowMap: any = {
					'left': 'var(--epods--box-shadow-forth-right)',
					'right': 'var(--epods--box-shadow-forth-left)',
					'top': 'var(--epods--box-shadow-forth-bottom)',
					'bottom': 'var(--epods--box-shadow-forth-top)',
				}
				let _shadow = 'var(--epods--box-shadow-forth-left)';
				_shadow = props.anchor ? _shadowMap[props.anchor] : _shadow;
				return {
					...drawerContainerStyle(_shadow, $theme),
				}
			},
		},
		Root: {
			style: {
				zIndex: props.zIndex || ('var(--epods--zindex-modal-backdrop)' as any),
				width: props.showBackdrop === false ? 'fit-content' : 'auto'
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
