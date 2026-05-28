import React, { useState } from 'react';
import { CategoryLabel } from '..';
import RegularLabelExample from './components/RegularLabelExample';
import SocialMediaExample from './components/SocialMediaExample';
import { Button } from '../../Button';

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

export const LabelPosition = () => {
  const [position, setPosition] = useState<'left' | 'right'>('left');

  return (
    <div className="d-flex justify-content-center align-items-center flex-column gap-m">
      <div className="d-flex flex-column gap-s align-items-center">
        Select CategoryLabel position
        <div className="d-flex gap-xs">
          {(['left', 'right'] as ('left' | 'right')[]).map((pos) => (
            <Button
              size="small"
              theme="inverted"
              isSelected={pos === position}
              key={pos}
              onClick={() => setPosition(pos)}
            >
              {pos.charAt(0).toUpperCase() + pos.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      <RegularLabelExample position={position} />
    </div>
  );
};
