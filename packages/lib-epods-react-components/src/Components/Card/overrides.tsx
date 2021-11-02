import React from 'react';
import { MIcon } from '../Icon';
import { useStyletron } from '../../Themes';
import { CardGeneralStyles, cardRootStyle } from './styles';
import { borderRadius, marginSize, paddingSize } from '../../Utilities/utils/Theming';
import * as meta from '../../meta-data.json';

export const overrides = (props: any, ref: any) => {
	const CardTitle = () => {
		const [css, theme]: any = useStyletron();

		if (props.hideHeader) return null;

		const withEllipsis = props.headerEllipsis
			? {
					textOverflow: 'ellipsis',
					width: '100%',
					overflow: 'hidden',
					wordBreak: 'break-all',
					whiteSpace: 'pre',
			  }
			: {};
		const paddingSizeValue = 'var(--epods--space-inset-m)';

		return (
			<>
				<div
					style={{
						...paddingSize(paddingSizeValue, paddingSizeValue, paddingSizeValue, paddingSizeValue),
						display: 'flex',
						alignItems: 'center',
						flex: '0 0 auto',
						background: props.headerBackground || 'var(--epods--color-bg)',
					}}
				>
					{props.icon && typeof props.icon == 'string' && (
						<MIcon
							icon={props.icon || 'home'}
							color={props.color || theme.card.iconColor}
							size={theme.card.iconSize}
							className={css({ marginRight: theme.card.iconMargin, alignSelf: 'center' })}
						/>
					)}
					{typeof props.icon != 'string' && props.icon}
					<div
						style={
							{
								...withEllipsis,
								fontWeight: 100,
								fontFamily: theme.card.headerFontFont,
								lineHeight: theme.card.headerFontHeight,
								fontSize: theme.card.headerFontSize,
								display: 'display',
								paddingRight: 'var(--epods--space-inset-s)',
								flexGrow: 1,
							} as any
						}
					>
						{props.header}
					</div>
				</div>
				<div
					style={{
						...marginSize('0rem', 'var(--epods--space-inset-m)', '0rem', 'var(--epods--space-inset-m)'),
						height: '0.1rem',
						backgroundColor: !props.hideSeparator ? 'var(--epods--color-border)' : 'transparent',
					}}
				/>
			</>
		);
	};

	return {
		Root: {
			style: cardRootStyle(props),
			props: {
				'data-epo': `epo-card-${meta.version}`,
				part: `epo-card-${meta.version}`,
				ref: ref,
			},
		},

		Contents: {
			style: CardGeneralStyles.cardContentStyle(),
		},

		Body: {
			style: CardGeneralStyles.cardBodyStyle(),
		},

		Title: {
			component: CardTitle,
		},
	};
};
