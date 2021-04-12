import React from 'react';
import { MIcon } from '../Icon';
import { useStyletron } from '../../Themes';
import { CardGeneralStyles, cardRootStyle } from './styles';
import { marginSize, paddingSize } from '../../Utilities/utils/Theming';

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
		const paddingSizeValue = '0px';

		return (
			<>
				<div
					style={{
						...paddingSize(paddingSizeValue, paddingSizeValue, paddingSizeValue,paddingSizeValue),
						display: 'flex',
						alignItems: 'center',
						flex: '0 0 auto',
						background: props.headerBackground || '#fff',
					}}
				>
					{props.icon && typeof props.icon == 'string' && (
						<MIcon
							icon={props.icon || 'home'}
							color={props.color || theme.card.iconColor}
							size={theme.card.iconSize}
							className={css({ paddingRight: theme.card.iconMargin, alignSelf: 'center' })}
						/>
					)}
					{typeof props.icon != 'string' && props.icon}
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
				<div
					style={{
						...marginSize(!props.hideSeparator ? 'var(--epods--space-inset-m)' : '0px', '0px',  'var(--epods--space-inset-m)', '0px'),
						borderBottom: !props.hideSeparator ? 'solid 1px #d8d8d8' : 'none',
					}}
				/>
			</>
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