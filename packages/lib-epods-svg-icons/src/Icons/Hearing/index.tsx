import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const Hearing = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Hearing'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M490 640c0 58 50 106 108 106s106-48 106-106-48-106-106-106-108 48-108 106zM326 912c-70-70-112-166-112-272s42-202 112-272l-60-60c-84 84-138 202-138 332s54 248 138 332zM726 170c46 0 84 40 84 86h86c0-94-76-170-170-170-24 0-48 4-70 14-58 30-92 74-118 152-14 42-38 62-72 88-38 28-84 64-122 134-30 54-46 112-46 166 0 168 132 298 300 298s298-130 298-298h-86c0 120-92 214-212 214s-214-94-214-214c0-40 12-86 34-126 30-56 66-82 100-108 40-30 80-62 102-128 22-64 42-84 72-100 8-4 22-8 34-8z" />
      </SvgIcon>
    );
  })
);
