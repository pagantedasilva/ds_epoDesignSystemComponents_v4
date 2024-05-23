import React from 'react';
import { FlippingCard, FlippingCardFront, FlippingCardOverlay, FlippingCardOverlayTitle, FlippingCardBack } from '..';
import { FlippingCardStandardProps } from '../types';
import { useStyletron } from '../../../Themes';

import { Button } from '../../Button';
import { InsertPhotoOutline } from '@epo/epods-react-components-neutral/lib/Icons/InsertPhotoOutline';

export default {
	title: 'Cards/Flipping Card',
	component: FlippingCard,
	argTypes: {
		overrides: { table: { disable: false } },
	},
};

export const _FlippingCard = ({ ...args }: FlippingCardStandardProps) => {
	const [css] = useStyletron();
	return (
		<FlippingCard {...args}>
			<FlippingCardFront>
				<div
					className={css({
						height: '100%',
						display: 'flex',
						justifyContent: 'center',
						alignItems: 'center',
						backgroundColor: '#E9EEF1',
					})}
				>
					<InsertPhotoOutline color="#BABEC1" size="180px" />
				</div>
				<FlippingCardOverlay>
					<FlippingCardOverlayTitle>A musical, dramatic, literary or artistic work?</FlippingCardOverlayTitle>
				</FlippingCardOverlay>
			</FlippingCardFront>
			<FlippingCardBack>
				<p className="m-0">
					It could be an innovative way you process customer queries, or manage your supply chain or handle
					financial transactions. Things like “loyalty cards” (to attract more customers) or “super-size”
					meals (to encourage customers to spend more) or endorsement by celebrities & influencers (to have
					more impact through marketing).
				</p>
				<Button className="mt-m2" iconBefore="arrow_forward" size="compact">
					More information
				</Button>
			</FlippingCardBack>
		</FlippingCard>
	);
};
