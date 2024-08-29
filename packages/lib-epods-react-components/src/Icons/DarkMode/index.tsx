import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DarkMode'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 896c-212.053 0-384-171.947-384-384s171.947-384 384-384 384 171.947 384 384c0 19.627-1.707 39.253-4.267 58.027-41.813-58.453-110.080-96.427-187.733-96.427-127.147 0-230.4 103.253-230.4 230.4 0 77.227 37.973 145.92 96.427 187.733-18.773 2.56-38.4 4.267-58.027 4.267v0z"
        />
      </SvgIcon>
    );
  })
);

export const DarkMode = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DarkMode'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 896c-212.053 0-384-171.947-384-384s171.947-384 384-384 384 171.947 384 384c0 19.627-1.707 39.253-4.267 58.027-41.813-58.453-110.080-96.427-187.733-96.427-127.147 0-230.4 103.253-230.4 230.4 0 77.227 37.973 145.92 96.427 187.733-18.773 2.56-38.4 4.267-58.027 4.267v0z"
        />
      </SvgIcon>
    );
  })
);
