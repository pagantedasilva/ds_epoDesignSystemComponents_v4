import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const Goat = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Goat'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M1022 636c2-2 2-8 0-10l-50-64c-2-2-6-4-8-4l-30 6-14-44c-6-10-20-10-26 0l-28 60-46 10-94-224 34-272c0-6-4-8-8-8h-40c-4 0-6 2-8 6l-40 162-20 34-50-196c0-4-4-6-8-6h-42c-4 0-8 4-8 8l46 270h-270l-70-132 16-136c2-6-2-10-8-10h-40c-2 0-6 0-8 4l-56 204-68-78 12-120c2-6-2-10-8-10h-44c-4 0-8 2-8 4l-26 112 42 164v288s-46 18-46 60h548c0 0 96-2 190 66 0 0-16 44 12 72 0 0 56-40 72-50 20-12 34 10 28 28-4 12-18 56-90 84-9.158 3.053-30.421 4.736-26 18 0 4 4 6 8 6 88-12 140-84 154-116 2-4 40-30 36-76 0-6 0-10 4-14z" />
      </SvgIcon>
    );
  })
);
