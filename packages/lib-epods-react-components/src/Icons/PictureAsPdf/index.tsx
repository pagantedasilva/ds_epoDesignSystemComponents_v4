import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PictureAsPdf'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 534v128h42v-128h-42zM170 768v-598h598v-84h-598c-46 0-84 38-84 84v598h84zM384 618v44h42v-44h-42zM874 662v64h-128v-256h64v84h64v64h-64v44h64zM704 534v128c0 36-28 64-64 64h-106v-256h106c36 0 64 28 64 64zM490 618v44c0 36-28 64-64 64h-106v-256h64v84h42c36 0 64 28 64 64zM854 938c46 0 84-38 84-84v-512c0-46-38-86-84-86h-512c-46 0-86 40-86 86v512c0 46 40 84 86 84h512z"
        />
      </SvgIcon>
    );
  })
);

export const PictureAsPdf = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PictureAsPdf'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 534v128h42v-128h-42zM170 768v-598h598v-84h-598c-46 0-84 38-84 84v598h84zM384 618v44h42v-44h-42zM874 662v64h-128v-256h64v84h64v64h-64v44h64zM704 534v128c0 36-28 64-64 64h-106v-256h106c36 0 64 28 64 64zM490 618v44c0 36-28 64-64 64h-106v-256h64v84h42c36 0 64 28 64 64zM854 938c46 0 84-38 84-84v-512c0-46-38-86-84-86h-512c-46 0-86 40-86 86v512c0 46 40 84 86 84h512z"
        />
      </SvgIcon>
    );
  })
);
