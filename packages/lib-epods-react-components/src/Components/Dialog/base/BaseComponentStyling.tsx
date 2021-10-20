import { ISmartProps } from '../types';
import { getHTMLAttributes } from '../../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../../Utilities/types/SharedProps';
import { StyleObject } from 'styletron-react';
import { dialogBackdropStyles, dialogCloseIconStyle, dialogDialogStyles, dialogRootStyles } from '../styles';
import React from 'react';
import { CloseIcon } from '../../../Utilities/utils/Theming';
import * as meta from '../../../meta-data.json';

export const BaseComponentStyling = (props: ISmartProps, theme: any) => {
	const HTMLAttrs = getHTMLAttributes(props);
	return {
		Root: {
			style: ({ $theme }: any) => {
				return {
					...dialogRootStyles($theme),
				};
			},
			props: {
				id: props.id,
				className: props.className,
				'data-epo': `epo-dialog-${meta.version}`,
				part: `epo-dialog-${meta.version}`,
			},
		},
		Dialog: {
			style: ({ $theme }: any) => {
				return dialogDialogStyles(props, $theme) as StyleObject;
			},
			props: {
				...getBaseCustomProps(props),
				...HTMLAttrs.dataProps,
				...HTMLAttrs.ariaProps,
			},
		},
		DialogContainer: {
			style: {
				...dialogBackdropStyles,
			},
		},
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
					<CloseIcon
						style={{
							cursor: 'pointer',
							position: 'absolute',
							top: 'var(--epods--dialog-header-closeicon-top)',
							right: 'var(--epods--dialog-header-closeicon-right)',
						}}
						onClick={onClick}
						onKeyPress={onKeyPress}
						aria-label="Close icon"
					/>
				);
			},
		},
	};
};
