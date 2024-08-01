import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ScreenRotation'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M320 108l58 56 162-162-28-2c-268 0-488 208-510 470h64c16-160 114-296 254-362zM632 120l272 272-512 512-272-272zM436 950l514-514c26-24 26-64 0-90l-272-272c-24-26-64-26-90 0l-514 514c-26 24-26 64 0 90l272 272c24 26 64 26 90 0zM704 916l-58-56-162 162 28 2c268 0 488-208 510-470h-64c-16 160-114 296-254 362z"
        />
      </SvgIcon>
    );
  })
);

export const ScreenRotation = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ScreenRotation'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M320 108l58 56 162-162-28-2c-268 0-488 208-510 470h64c16-160 114-296 254-362zM632 120l272 272-512 512-272-272zM436 950l514-514c26-24 26-64 0-90l-272-272c-24-26-64-26-90 0l-514 514c-26 24-26 64 0 90l272 272c24 26 64 26 90 0zM704 916l-58-56-162 162 28 2c268 0 488-208 510-470h-64c-16 160-114 296-254 362z"
        />
      </SvgIcon>
    );
  })
);
