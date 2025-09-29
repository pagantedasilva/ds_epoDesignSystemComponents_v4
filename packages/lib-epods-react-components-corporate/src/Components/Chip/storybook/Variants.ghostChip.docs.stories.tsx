import React from 'react';
import { GhostChip } from '..';

export default {
  title: 'Information/Chip/Variants',
  component: GhostChip,
};

export const GhostChips = () => {
  return (
    <>
      <div className="mb-s">
        <GhostChip size="tiny">GhostChip</GhostChip>
        <GhostChip size="small">GhostChip</GhostChip>
        <GhostChip size="medium">GhostChip</GhostChip>
      </div>
    </>
  );
};
