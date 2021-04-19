import { drawerBodyStyle, StyledClose } from './styles';
import React from 'react';
import { useStyletron } from 'baseui';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { ISmartProps } from './types';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { StatefulTooltip } from '../Tooltip';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';

function CustomClose(props: React.ComponentProps<typeof StyledClose>) {
	const mountNode = React.useRef<HTMLDivElement | null>(null);
	const [css] = useStyletron();
	return (
		<div ref={mountNode} className={css({ position: 'relative' })}>
			<StatefulTooltip
				content="Close"
				// @ts-ignore
				mountNode={mountNode.current}
				position="bottomRight"
			>
				<StyledClose {...props} />
			</StatefulTooltip>
		</div>
	);
}

export const overrides = (props: ISmartProps, theme: typeof Theme, css: any) => {
	const HTMLAttrs = getHTMLAttributes(props);
	return {
		Close: {
			component: CustomClose,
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
				boxShadow: '0rem 0.8rem 1.6rem 0rem rgba(94, 124, 143,0.3)',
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
