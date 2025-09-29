import React from 'react';
import { Skeleton } from '..';

export default {
  title: 'Information/Skeleton/Theme and layout/Shapes',
  component: Skeleton,
};

export const Shapes = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'row', width: '500px', justifyContent: 'space-between' }}>
      <Skeleton height="100px" width="100px" />
      <Skeleton height="100px" width="100px" borderRadius="25%" />
      <Skeleton width="100px" height="100px" borderRadius="50%" />
      <Skeleton width="100px" rows={3} rowHeight="22px" />
    </div>
  );
};
