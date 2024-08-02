import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhoneBluetoothSpeaker'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 362c24 0 42-18 42-42v-150c0-24-18-42-42-42-400 0-726 326-726 726 0 24 18 42 42 42h150c24 0 42-18 42-42 0-54 8-104 24-152 4-14 2-32-10-44l-94-94c62-122 162-220 282-282l94 94c12 12 30 14 44 10 48-16 98-24 152-24zM768 716v-80l40 40zM768 900v-80l40 40zM628 618l-30 30 118 120-118 120 30 30 98-98v162h20l122-122-92-92 92-92-122-122h-20v162z"
        />
      </SvgIcon>
    );
  })
);

export const PhoneBluetoothSpeaker = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhoneBluetoothSpeaker'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 362c24 0 42-18 42-42v-150c0-24-18-42-42-42-400 0-726 326-726 726 0 24 18 42 42 42h150c24 0 42-18 42-42 0-54 8-104 24-152 4-14 2-32-10-44l-94-94c62-122 162-220 282-282l94 94c12 12 30 14 44 10 48-16 98-24 152-24zM768 716v-80l40 40zM768 900v-80l40 40zM628 618l-30 30 118 120-118 120 30 30 98-98v162h20l122-122-92-92 92-92-122-122h-20v162z"
        />
      </SvgIcon>
    );
  })
);
