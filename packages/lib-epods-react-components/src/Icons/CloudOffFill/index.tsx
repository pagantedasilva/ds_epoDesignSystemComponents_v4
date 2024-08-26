import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CloudOffFill'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M747.203 574.718c-21.761 110.399-118.72 193.277-235.197 193.277-47.358 0-91.198-13.759-128.318-37.44l444.793-444.794c40.639 29.119 67.518 76.48 67.518 130.239 0 84.479-65.598 152.957-148.798 158.717zM312.003 639.678c-102.078-4.481-183.999-88.319-183.999-191.679 0-105.918 86.080-191.998 191.998-191.998h456.636l-424.634 415.994-40.001-32.321z"
        />
      </SvgIcon>
    );
  })
);

export const CloudOffFill = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CloudOffFill'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M747.203 574.718c-21.761 110.399-118.72 193.277-235.197 193.277-47.358 0-91.198-13.759-128.318-37.44l444.793-444.794c40.639 29.119 67.518 76.48 67.518 130.239 0 84.479-65.598 152.957-148.798 158.717zM312.003 639.678c-102.078-4.481-183.999-88.319-183.999-191.679 0-105.918 86.080-191.998 191.998-191.998h456.636l-424.634 415.994-40.001-32.321z"
        />
      </SvgIcon>
    );
  })
);
