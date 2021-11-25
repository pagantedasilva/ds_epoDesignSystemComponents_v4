import { Delete } from 'baseui/icon';
import React from 'react';
import { snackbarBaseStyle, snackbarCloseStyle } from './styles';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { Tooltip } from '../Tooltip';
import { Button } from '../Button';
import { paddingSize } from '../../Utilities/utils/Theming';
import * as meta from '../../meta-data.json';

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
				'data-epo': `epo-feedback-${meta.version}`,
				part: `epo-feedback-${meta.version}`,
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
					}
					onClick(e);
				};
				return (
					<div
						style={{
							alignSelf: props.noEllipsis ? 'baseline' : 'initial',
						}}
					>
						{/* <Tooltip content="Close">  // TODO: review v3.0
							<span>
								<Button
									onClick={onKeyPress}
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
									<Delete aria-hidden="true" size="small" />
								</Button>
							</span>
						</Tooltip> */}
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
