import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const PencilBoxMultiple = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PencilBoxMultiple'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M862.72 938.667h-530.773c-41.813 0-75.947-34.133-75.947-75.947v-530.773c0-41.813 34.133-75.947 75.947-75.947h530.773c41.813 0 75.947 33.707 75.947 75.947v530.773c0 41.813-34.133 75.947-75.947 75.947zM471.893 384h-87.893v87.893l258.56 258.56 87.893-87.893-258.56-258.56zM797.867 710.4l-42.667-42.667-87.467 87.467 42.667 42.667c8.96 9.387 23.893 9.387 32.853 0l54.613-54.613c9.387-8.96 9.387-23.893 0-32.853zM170.667 768h-85.333v-597.333c0-47.36 38.4-85.333 85.333-85.333h597.333v85.333h-597.333v597.333z" />
      </SvgIcon>
    );
  })
);
