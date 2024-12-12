import React from 'react';
import { FlippingCard, FlippingCardBack, FlippingCardFront, FlippingCardOverlay, FlippingCardOverlayTitle } from '..';
import { Button } from '../../Button';
import { FlippingCardStandardProps } from '../types';
import { CardImage } from '../../Card';

export default {
  title: 'Cards/Flipping Card',
  component: FlippingCard,
  argTypes: {
    overrides: { table: { disable: false } },
  },
};

export const _FlippingCard = ({ ...args }: FlippingCardStandardProps) => {
  return (
    <FlippingCard {...args}>
      <FlippingCardFront>
        <CardImage url="https://picsum.photos/600/300" />
        <FlippingCardOverlay>
          <FlippingCardOverlayTitle>A musical, dramatic, literary or artistic work?</FlippingCardOverlayTitle>
        </FlippingCardOverlay>
      </FlippingCardFront>
      <FlippingCardBack>
        <p className="m-0">
          It could be an innovative way you process customer queries, or manage your supply chain or handle financial
          transactions. Things like “loyalty cards” (to attract more customers) or “super-size” meals (to encourage
          customers to spend more) or endorsement by celebrities & influencers (to have more impact through marketing).
        </p>
        <Button className="mt-m2" iconBefore="arrow_forward" size="compact">
          More information
        </Button>
      </FlippingCardBack>
    </FlippingCard>
  );
};
