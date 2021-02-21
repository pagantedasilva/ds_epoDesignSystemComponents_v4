import React from 'react';
import { Card as CardBW } from 'baseui/card';
import { Button } from '../Button';
import { EpoCardGeneralStyles } from './styles';
import { IDummyProps } from './types';
import { overrides } from './overrides';

export const View = (props: IDummyProps) => {
	const CardComponent = () => {
		return (
			<CardBW title={props.title} overrides={overrides(props)}>
				<main style={EpoCardGeneralStyles.cardBodyStyle}>
					<div
						style={{
							display: 'inline-block',
							width: props.image
								? 'calc(100% - var(--epods--space-inset-base-m) - var(--epods--card-img-size))'
								: '100%',
							minWidth: '100px',
							marginRight: props.image ? 'var(--epods--space-inset-base-m)' : '0',
						}}
					>
						{props.children}
					</div>
					{props.image && (
						<div
							style={{
								...EpoCardGeneralStyles.cardBodyImage,
								...{ backgroundImage: "url('" + props.image + "')" },
							}}
						/>
					)}
				</main>
				{props.action && (
					<footer style={EpoCardGeneralStyles.cardFooterStyle}>
						<Button theme="secondary" onClick={(e: any) => props.onAction && props.onAction(e)}>
							{props.action}
						</Button>
					</footer>
				)}
			</CardBW>
		);
	};

	return <CardComponent />;
};
