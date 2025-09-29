import React from 'react';
import { Chip } from '..';

export default {
  title: 'Information/Chip/Variants',
  component: Chip,
};

export const FocusableChip = () => {
  return (
    <div className="p-m">
      <Chip
        onClick={(e) => console.log('onClick ', e)}
        onKeyDown={(e) => console.log('onKeyDown ', e)}
        isDeletable={false}
      >
        FocusableChip
      </Chip>
    </div>
  );
};
