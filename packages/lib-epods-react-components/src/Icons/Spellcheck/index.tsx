import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Spellcheck'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M922 530l60-60-406-406-216 218 60 60 156-158zM274 554h176l-88 236zM532 342l-50 128h-240l-48-128h-90l218 554h80l218-554h-88z"
        />
      </SvgIcon>
    );
  })
);

export const Spellcheck = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Spellcheck'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M922 530l60-60-406-406-216 218 60 60 156-158zM274 554h176l-88 236zM532 342l-50 128h-240l-48-128h-90l218 554h80l218-554h-88z"
        />
      </SvgIcon>
    );
  })
);
