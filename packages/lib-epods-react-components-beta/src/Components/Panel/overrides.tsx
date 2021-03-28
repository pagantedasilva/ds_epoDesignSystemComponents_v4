import React from 'react';
import { StyletronComponent } from 'styletron-react';
import { styled } from '../../Themes';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { MIcon } from '../Icon';
import { PanelContainerStyles, panelContentStyles, panelHeaderStyles } from './styles';
import { IDummyProps } from './types';

export const PanelOverrides = (props: IDummyProps) => {
	const HTMLAttrs = getHTMLAttributes(props);

	const StyledIconOverrides: StyletronComponent<any> = styled('div', ({ $theme }: any) => {
		return {
			marginRight: $theme.panel.panelHeaderIconMarginRight,
		};
	});

	return {
		PanelContainer: {
			...PanelContainerStyles(),
			props: {
				'data-epo': 'epo-panel',
				id: props.id,
				...HTMLAttrs.dataProps,
				className: props.className,
				...getBaseCustomProps(props),
			},
		},
		Header: {
			...(panelHeaderStyles(props, HTMLAttrs) as object),
			props: {
				'data-epo': 'epo-panel',
				...HTMLAttrs.ariaProps,
				tabIndex: props.tabIndex || 0,
				...props['header-props'],
			},
		},
		ToggleIcon: {
			component: () => {
				return (
					<StyledIconOverrides>
						<MIcon icon={!props.status ? 'keyboard_arrow_right' : 'keyboard_arrow_down'} for="button" />
					</StyledIconOverrides>
				);
			},
		},
		Content: {
			...panelContentStyles(),
			props: {
				'data-epo': 'epo-panel',
			},
		},
	};
};
