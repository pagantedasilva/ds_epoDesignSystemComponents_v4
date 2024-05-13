import React from 'react';
import ReactFocusLock from 'react-focus-lock';
import { parseStyleObject } from '../../Utilities/utils/Funtions/parseStyleObject';
import { StyleObject } from 'styletron-standard';
import meta from '../../meta-data.json';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { CloseIconComponent } from '../../Utilities/utils/Theming';
import { Button } from '../Button';
import { drawerBodyStyle, drawerCloseStyles, drawerContainerStyle } from './styles';
import { ISmartProps } from './types';

export const overrides = (props: ISmartProps, onDetach: () => void, detached: boolean) => {
	const HTMLAttrs = getHTMLAttributes(props);
	const { focusLock = true } = props
	const closeOffset = props.offset
		? 'calc(var(--epods--drawer-close-spacing-top) + ' + props.offset + ' + 10px)'
		: 'calc(var(--epods--drawer-close-spacing-top) + 10px)';

	return {
		Close: {
			component: ({ onClick }: any) => (
				<div style={{ width: '35px' }}>
					<div style={{ position: 'relative', zIndex: '2' }}>
						<CloseIconComponent
							disableClearTooltip={props.disableClearTooltip}
							onClick={onClick}
							style={{
								position: 'absolute',
								marginLeft: props.dettachable ? '5px' : '-5px',
								...drawerCloseStyles(props),
								right: '5px',
							}}
						/>
					</div>
					<div style={{ position: 'relative', zIndex: '1' }}>
						{props.dettachable && (
							<Button
								style={{
									position: 'absolute',
									...parseStyleObject(drawerCloseStyles(props)),
									top: closeOffset,
									right: '3px',
								}}
								theme="toggle-phantom"
								isSelected={detached}
								onClick={onDetach}
								iconBefore="pin"
							/>
						)}
					</div>
				</div>
			),
		},
		DrawerBody: {
			style: () => {
				return {
					...drawerBodyStyle(props),
				};
			},
			props: {
				'data-epo': `epo-drawer-${meta.version}`,
				part: `epo-drawer-${meta.version}`,
			},
		},
		Backdrop: {
			style: () => {
				const _show = props.showBackdrop === false ? { display: 'none' } : {};
				return {
					..._show,
				};
			},
		},
		DrawerContainer: {
			style: () => {
				let _shadowMap: StyleObject = {
					left: 'var(--epods--box-shadow-forth-right)',
					right: 'var(--epods--box-shadow-forth-left)',
					top: 'var(--epods--box-shadow-forth-bottom)',
					bottom: 'var(--epods--box-shadow-forth-top)',
				};
				let _shadow = 'var(--epods--box-shadow-forth-left)';
				_shadow = _shadowMap[props.anchor]?.toString() || _shadow;

				let _detached = detached
					? {
						height: '80vh',
						width: '80vw',
						left: '10vw',
						top: '10vh',
					}
					: {};
				return {
					...drawerContainerStyle(_shadow),
					..._detached,
				};
			},
		},
		Root: {
			component: ({ children, ...propsRoot }) => {
				const allProps = {
					...propsRoot,
					'data-epo': `epo-drawer-${meta.version}`,
					part: `epo-drawer-${meta.version}`,
					id: props.id,
					className: props.className,
					...HTMLAttrs.ariaProps,
					...HTMLAttrs.dataProps,
					...getBaseCustomProps(props),
					style: {
						zIndex: props.zIndex || 'var(--epods--zindex-modal-backdrop)',
						width: props.showBackdrop ? 'auto' : 'fit-content',
					}
				}
				/**
				 * Baseweb bug: component has a bug with the focus lock
				 */
				return (<>
					{focusLock
						?
						<ReactFocusLock>
							<div {...allProps}>
								{children}
							</div>
						</ReactFocusLock>
						:
						<div {...allProps}>
							{children}
						</div>
					}
				</>)
			}
		},
	};
};
