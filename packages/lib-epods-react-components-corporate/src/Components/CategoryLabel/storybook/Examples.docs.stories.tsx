import React from 'react';
import { CategoryLabel } from '..';
import RegularLabelExample from './components/RegularLabelExample';
import SocialMediaExample from './components/SocialMediaExample';

export default {
  title: 'Information/CategoryLabel',
  component: CategoryLabel,
  args: {
    story: 'prod',
  },
};

export const Examples = () => (
  <div className="d-flex flex-column gap-m align-items-center">
    <RegularLabelExample />

    <div className="d-flex gap-xl justify-content-center align-items-center">
      <SocialMediaExample type="regular" text="Social Media" platform="Facebook" />
      <SocialMediaExample type="special-promo" text="Special Promo" platform="LinkedIn" />
    </div>
  </div>
);
