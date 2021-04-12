import React from 'react';
import { MIcon } from '../Icon';
import { useStyletron } from '../../Themes';
import { CardGeneralStyles, cardRootStyle } from './styles';

export const overrides = (props: any) => {
	const CardTitle = () => {
		const [css, theme]: any = useStyletron();

		return (
			<div style={CardGeneralStyles.cardTitleContiner(props, theme)}>
				<MIcon
					icon={props.icon || 'home'}
					color={props.color || theme.card.iconColor}
					size={theme.card.iconSize}
					className={css({ paddingRight: theme.card.iconMargin, alignSelf: 'center' })}
				/>
				<div style={CardGeneralStyles.cardTitleStyle(props, theme)}>{props.header}</div>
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
			component: CardTitle,
		},
	};
};
