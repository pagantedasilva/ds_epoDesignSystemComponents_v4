import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'OutgoingArrow'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M678.397 810.672v-85.336h89.601v-426.672h-89.601v-85.336h174.936v597.34h-174.936zM674.137 469.757h-336.38l116.521-111.952-61.56-59.143-222.050 213.335 222.050 213.335 61.56-59.145-116.521-111.951h336.38v-84.488z"
        />
      </SvgIcon>
    );
  })
);

export const OutgoingArrow = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'OutgoingArrow'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M678.397 810.672v-85.336h89.601v-426.672h-89.601v-85.336h174.936v597.34h-174.936zM674.137 469.757h-336.38l116.521-111.952-61.56-59.143-222.050 213.335 222.050 213.335 61.56-59.145-116.521-111.951h336.38v-84.488z"
        />
      </SvgIcon>
    );
  })
);
