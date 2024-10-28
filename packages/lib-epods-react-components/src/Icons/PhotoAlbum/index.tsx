import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhotoAlbum'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 214h512l-164 218-128-164-92 110zM256 854v-342l106 64 108-64v342h-214zM768 938c46 0 86-38 86-84v-684c0-46-40-84-86-84h-512c-46 0-86 38-86 84v684c0 46 40 84 86 84h512z"
        />
      </SvgIcon>
    );
  })
);

export const PhotoAlbum = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhotoAlbum'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 214h512l-164 218-128-164-92 110zM256 854v-342l106 64 108-64v342h-214zM768 938c46 0 86-38 86-84v-684c0-46-40-84-86-84h-512c-46 0-86 38-86 84v684c0 46 40 84 86 84h512z"
        />
      </SvgIcon>
    );
  })
);
