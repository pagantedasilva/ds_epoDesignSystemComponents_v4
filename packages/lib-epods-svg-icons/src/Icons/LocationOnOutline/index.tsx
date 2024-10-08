import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const LocationOnOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocationOnOutline'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M512 938.667c-165.12 0-298.667-133.547-298.667-298.667 0-224 298.667-554.667 298.667-554.667s298.667 330.667 298.667 554.667c0 165.12-133.547 298.667-298.667 298.667zM298.667 640c0 117.76 95.573 213.333 213.333 213.333s213.333-95.573 213.333-213.333c0-122.88-122.88-306.773-213.333-421.547-88.747 113.92-213.333 299.947-213.333 421.547zM618.667 640c0-58.91-47.756-106.667-106.667-106.667s-106.667 47.756-106.667 106.667c0 58.91 47.756 106.667 106.667 106.667s106.667-47.756 106.667-106.667z" />
      </SvgIcon>
    );
  })
);
