import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NetworkCheck'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 470c86 86 200 126 312 122l-56-122c-62-8-124-38-172-86zM726 384c-16 16-34 30-52 42l24 124c40-20 78-46 112-80zM896 554c-52 52-112 92-176 118l22 120c88-32 170-82 240-152zM42 640c160 160 380 220 586 184l-50-114c-160 20-328-34-450-156zM678 810c12 0 22-8 22-20l-104-550v-2c-8-38-44-68-84-68-48 0-86 38-86 86 0 14 4 30 10 42l222 496c3.146 9.438 9.124 16 20 16z"
        />
      </SvgIcon>
    );
  })
);

export const NetworkCheck = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NetworkCheck'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 470c86 86 200 126 312 122l-56-122c-62-8-124-38-172-86zM726 384c-16 16-34 30-52 42l24 124c40-20 78-46 112-80zM896 554c-52 52-112 92-176 118l22 120c88-32 170-82 240-152zM42 640c160 160 380 220 586 184l-50-114c-160 20-328-34-450-156zM678 810c12 0 22-8 22-20l-104-550v-2c-8-38-44-68-84-68-48 0-86 38-86 86 0 14 4 30 10 42l222 496c3.146 9.438 9.124 16 20 16z"
        />
      </SvgIcon>
    );
  })
);
