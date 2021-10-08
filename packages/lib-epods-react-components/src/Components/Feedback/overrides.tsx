import { Delete } from 'baseui/icon';
import React from 'react';
import { snackbarBaseStyle, snackbarCloseStyle } from './styles';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { Tooltip } from '../Tooltip';
import { Button } from '../Button';
import { paddingSize } from '../../Utilities/utils/Theming';

export const overrides = (props: any) => {
	const HTMLAttrs = getHTMLAttributes(props);
	return {
		Body: {
			style: ({ $theme }: any) => {
				return {
					...snackbarBaseStyle(props.kind, $theme, props.noShadow),
					width: '100%',
				};
			},
			props: {
				'data-epo': 'epo-feedback',
				className: props.className,
				...HTMLAttrs.dataProps,
				...HTMLAttrs.ariaProps,
				...getBaseCustomProps(props),
				role: 'alert',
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
						style={{
							alignSelf: props.noEllipsis ? 'baseline' : 'initial',
						}}
					>
						<Tooltip content="Close">
							<span>
								<Button
									onKeyPress={onKeyPress}
									theme="minimal"
									aria-label="Close"
									overrides={{
										BaseButton: {
											style: {
												...paddingSize('0', '0', '0', '0'),
											},
										},
									}}
								>
									<Delete aria-hidden="true" size="1.8rem" />
								</Button>
							</span>
						</Tooltip>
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
