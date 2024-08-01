import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PinOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M221.65 921.651l-45.95-45.935 188.409-188.41v-175.308l-84.932-84.933v-85.931h221.828v-255.8h67.947v255.8h141.33l92.070-92.066 45.949 45.935-626.65 626.649zM322.141 913.069l383.698-383.7v323.367h41.969v85.932h-425.669v-25.598z"
        />
      </SvgIcon>
    );
  })
);

export const PinOff = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PinOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M221.65 921.651l-45.95-45.935 188.409-188.41v-175.308l-84.932-84.933v-85.931h221.828v-255.8h67.947v255.8h141.33l92.070-92.066 45.949 45.935-626.65 626.649zM322.141 913.069l383.698-383.7v323.367h41.969v85.932h-425.669v-25.598z"
        />
      </SvgIcon>
    );
  })
);
