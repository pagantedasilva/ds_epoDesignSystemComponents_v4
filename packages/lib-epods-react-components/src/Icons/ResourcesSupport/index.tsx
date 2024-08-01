import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ResourcesSupport'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M85.333 170.667v224h181.333v-42.667h64v42.667h362.667v-42.667h64v42.667h181.333v-224h-853.333zM85.333 618.667c0 17.6 6.267 32.667 18.8 45.2s27.6 18.8 45.2 18.8h149.333v106.667c0 17.6 6.267 32.667 18.8 45.2s27.6 18.8 45.2 18.8h298.667c17.6 0 32.666-6.266 45.201-18.8 12.531-12.533 18.799-27.6 18.799-45.2v-106.667h149.333c17.6 0 32.666-6.266 45.201-18.8 12.531-12.533 18.799-27.6 18.799-45.2v-192h-181.333v74.667h-64v-74.667h-362.667v74.667h-64v-74.667h-181.333v192zM362.667 682.667h298.667v106.667h-298.667v-106.667z"
        />
      </SvgIcon>
    );
  })
);

export const ResourcesSupport = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ResourcesSupport'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M85.333 170.667v224h181.333v-42.667h64v42.667h362.667v-42.667h64v42.667h181.333v-224h-853.333zM85.333 618.667c0 17.6 6.267 32.667 18.8 45.2s27.6 18.8 45.2 18.8h149.333v106.667c0 17.6 6.267 32.667 18.8 45.2s27.6 18.8 45.2 18.8h298.667c17.6 0 32.666-6.266 45.201-18.8 12.531-12.533 18.799-27.6 18.799-45.2v-106.667h149.333c17.6 0 32.666-6.266 45.201-18.8 12.531-12.533 18.799-27.6 18.799-45.2v-192h-181.333v74.667h-64v-74.667h-362.667v74.667h-64v-74.667h-181.333v192zM362.667 682.667h298.667v106.667h-298.667v-106.667z"
        />
      </SvgIcon>
    );
  })
);
