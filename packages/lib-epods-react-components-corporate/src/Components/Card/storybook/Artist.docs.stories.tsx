import React from 'react';
import { useStyletron } from '../../../Themes';
import { Card, CardImage } from '../../Card';

export default {
  title: 'Information/Card/Variants',
  component: Card,
};
export const Artist = () => {
  const [css] = useStyletron();
  return (
    <Card shadow={false}>
      <CardImage url="https://picsum.photos/600/300" />
      <h5 className="mt-m mb-0">Report on e-GCC meeting</h5>
    </Card>
  );
};
