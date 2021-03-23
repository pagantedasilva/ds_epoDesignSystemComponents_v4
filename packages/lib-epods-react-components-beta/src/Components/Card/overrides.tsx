import React from 'react';
import {MIcon} from "../Icon";
import {useStyletron} from "../../Themes";
import {CardGeneralStyles} from "./styles";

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

		return <div style={{
			paddingBottom: 'var(--epods--space-inset-m)',
			borderBottom: 'solid 1px #d8d8d8',
			display: 'flex',
			alignItems: 'flex-end',
		}}><MIcon
			icon={props.icon || 'home'}
			color={props.color || theme.card.iconColor}
			size={theme.card.iconSize}
			className={ css({paddingRight: theme.card.iconMargin, alignSelf: 'center'})}
		/>
			<div style={{...withEllipsis, ...theme.typography.fontBaseH4, display: 'display', paddingRight: 'var(--epods--space-inset-s)' }}>{props.header}</div>
		</div>
	}

	return {
		Root: {
			style: CardGeneralStyles.cardRootStyle(),
			props: {
				"data-epo": "epo-card"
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
