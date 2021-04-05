import React from 'react';
import { MIcon } from '../Icon';
import { useStyletron } from '../../Themes';
import { CardGeneralStyles, cardRootStyle } from './styles';

export const overrides = (props: any) => {
	const CardTitle = () => {
		const [css, theme]: any = useStyletron();

		const withEllipsis = props.headerEllipsis
			? {
					textOverflow: 'ellipsis',
					width: '100%',
					overflow: 'hidden',
					wordBreak: 'break-all',
					whiteSpace: 'pre',
			  }
			: {};

		return (
			<div
				style={{
					paddingBottom: 'var(--epods--space-inset-m)',
					borderBottom: 'solid 1px #d8d8d8',
					display: 'flex',
					alignItems: 'flex-end',
					flex: '0 0 auto',
				}}
			>
				<MIcon
					icon={props.icon || 'home'}
					color={props.color || theme.card.iconColor}
					size={theme.card.iconSize}
					className={css({ paddingRight: theme.card.iconMargin, alignSelf: 'center' })}
				/>
				<div
					style={{
						...withEllipsis,
						...theme.typography.fontBaseH4,
						display: 'display',
						paddingRight: 'var(--epods--space-inset-s)',
						flexGrow: '1',
					}}
				>
					{props.header}
				</div>
			</div>
		);
	};

	return {
		Root: {
			style: cardRootStyle(props),
			props: {
				'data-epo': 'epo-card',
			},
		},

		Contents: {
			style: CardGeneralStyles.cardContentStyle(),
		},

		Body: {
			style: CardGeneralStyles.cardBodyStyle(),
		},

		Title: {
			style: {},
			component: CardTitle,
		},
	};
};
