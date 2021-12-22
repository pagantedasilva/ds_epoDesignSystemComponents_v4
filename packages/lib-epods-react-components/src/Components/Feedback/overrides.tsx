import { Delete } from 'baseui/icon';
import React from 'react';
import { snackbarBaseStyle, snackbarCloseStyle, feedbackCloseStyle } from './styles';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { Tooltip } from '../Tooltip';
import { Button } from '../Button';
import { paddingSize } from '../../Utilities/utils/Theming';
import { useStyletron } from '../../Themes';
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
			           // TODO: review : why it? Joao
			component: // React.forwardRef(({ onClick }: any, ref: any) => {
				({ onClick }: any) => {
				const [css] = useStyletron();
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
						//ref={ref}
						className={css(
							props.noEllipsis ? { ...feedbackCloseStyle, alignSelf: 'baseline' } : feedbackCloseStyle,
						)}
						role="button"
						tabIndex={0}
						onClick={onClick}
						onKeyPress={onKeyPress}
						aria-label="Close icon"
					>
						<Tooltip content="Close">
							<Button
								onClick={onKeyPress}
								theme="minimal"
								aria-label="Close"
								overrides={{
									BaseButton: {
										style: {
											...paddingSize('0', '0', '0', '0'),
											':hover': { background: 'transparent' },
										},
									},
								}}
							>
								<Delete aria-hidden="true" size="small" color="var(--epods--color-text-primary)" />
							</Button>
						</Tooltip>
					</div>
				);
			} //),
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
