import { Delete } from 'baseui/icon';
import React from 'react';
import { feedbackCloseStyle, snackbarBaseStyle, snackbarCloseStyle } from './styles';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import * as meta from '../../meta-data.json';

export const overrides = (props: any) => {
	const HTMLAttrs = getHTMLAttributes(props);
	return {
		Body: {
			style: ({ $theme }: any) => {
				return {
					...snackbarBaseStyle(props.kind, $theme),
				};
			},
			props: {
				'data-epo': `epo-feedback-${meta.version}`,
				part: `epo-feedback-${meta.version}`,
				className: props.className,
				...HTMLAttrs.dataProps,
				...HTMLAttrs.ariaProps,
				...getBaseCustomProps(props),
				id: props.id,
			},
		},
		CloseIcon: {
			style: snackbarCloseStyle,
			component: React.forwardRef(({ onClick }: any, ref: any) => {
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
						ref={ref}
						style={props.noEllipsis ? { ...feedbackCloseStyle, alignSelf: 'baseline' } : feedbackCloseStyle}
						role="button"
						tabIndex={0}
						onClick={onClick}
						onKeyPress={onKeyPress}
						aria-label="Close icon"
					>
						<Delete color="var(--epods--color-text-primary)" />
					</div>
				);
			}),
		},
		InnerContainer: {
			style: () => {
				return {
					overflow: 'hidden',
				};
			},
		},
	};
};
