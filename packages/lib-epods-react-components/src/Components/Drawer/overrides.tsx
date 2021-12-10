import { drawerBodyStyle, drawerCloseStyles } from './styles';
import React from 'react';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { ISmartProps } from './types';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { StatefulTooltip, Tooltip } from '../Tooltip';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { MIcon } from '../Icon';
import { CloseIcon } from '../../Utilities/utils/Theming';
import * as meta from '../../meta-data.json';
import { useStyletron } from '../../Themes';
import { focusRing } from '../../Themes/base/focusRing';

export const overrides = (props: ISmartProps, theme: typeof Theme, css: any) => {
	const HTMLAttrs = getHTMLAttributes(props);
	return {
		Close: {
			component: (({ onClick }: any) => {
				const onKeyPress = (e: any) => {
					const enterOrSpace =
						e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar' || e.which === 13 || e.which === 32;
					if (enterOrSpace) {
						e.preventDefault();
						onClick(e);
					}
				};
				// TODO: move the Hook React.useRef to a real functional component
				const mountNode = React.useRef<HTMLDivElement | null>(null);
				const [css] = useStyletron();

				return (
					<div ref={mountNode} className={css({ position: 'relative', ...drawerCloseStyles(props) })}>
						<StatefulTooltip
							content="Close"
							// @ts-ignore
							mountNode={mountNode.current}
							placement="bottomRight"
						>
							<span
								role="button"
								tabIndex={0}
								onClick={onClick}
								onKeyPress={onKeyPress}
								aria-label="Close"
								className={css(focusRing)}
							>
								<CloseIcon role="none" style={{ color: 'var(--epods--color-text-primary)' }} />
							</span>
						</StatefulTooltip>
					</div>
				);
			}) as React.FC<any>,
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
				boxShadow: '0rem 0.8rem 1.6rem 0rem rgba(94, 124, 143,0.3)',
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
