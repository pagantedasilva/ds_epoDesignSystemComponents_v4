import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MusicNote'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 896h256v-170h-170v-428c0-94-78-170-172-170s-170 76-170 170 76 172 170 172c32 0 60-10 86-24v450z"
        />
      </SvgIcon>
    );
  })
);

export const MusicNote = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MusicNote'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 896h256v-170h-170v-428c0-94-78-170-172-170s-170 76-170 170 76 172 170 172c32 0 60-10 86-24v450z"
        />
      </SvgIcon>
    );
  })
);
