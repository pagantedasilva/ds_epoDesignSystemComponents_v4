import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LibraryMusic'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 768v-598h598v-84h-598c-46 0-84 38-84 84v598h84zM768 726v84h-170v-234c-18 14-40 22-64 22-58 0-108-50-108-108s50-106 108-106 106 48 106 106v236h128zM854 938c46 0 84-38 84-84v-512c0-46-38-86-84-86h-512c-46 0-86 40-86 86v512c0 46 40 84 86 84h512z"
        />
      </SvgIcon>
    );
  })
);

export const LibraryMusic = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LibraryMusic'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 768v-598h598v-84h-598c-46 0-84 38-84 84v598h84zM768 726v84h-170v-234c-18 14-40 22-64 22-58 0-108-50-108-108s50-106 108-106 106 48 106 106v236h128zM854 938c46 0 84-38 84-84v-512c0-46-38-86-84-86h-512c-46 0-86 40-86 86v512c0 46 40 84 86 84h512z"
        />
      </SvgIcon>
    );
  })
);
