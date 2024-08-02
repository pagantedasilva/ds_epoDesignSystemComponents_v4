import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PanoramaWideAngle'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 854c116 0 224-12 340-32l38-6 12-38c24-88 36-178 36-266s-12-178-36-266l-12-38-38-6c-116-20-224-32-340-32s-224 12-340 32l-38 6-12 38c-24 88-36 178-36 266s12 178 36 266l12 38 38 6c116 20 224 32 340 32zM512 768c-104 0-202-10-312-28-20-76-30-152-30-228s10-152 30-228c110-18 208-28 312-28s202 10 312 28c20 76 30 152 30 228s-10 152-30 228c-110 18-208 28-312 28z"
        />
      </SvgIcon>
    );
  })
);

export const PanoramaWideAngle = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PanoramaWideAngle'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 854c116 0 224-12 340-32l38-6 12-38c24-88 36-178 36-266s-12-178-36-266l-12-38-38-6c-116-20-224-32-340-32s-224 12-340 32l-38 6-12 38c-24 88-36 178-36 266s12 178 36 266l12 38 38 6c116 20 224 32 340 32zM512 768c-104 0-202-10-312-28-20-76-30-152-30-228s10-152 30-228c110-18 208-28 312-28s202 10 312 28c20 76 30 152 30 228s-10 152-30 228c-110 18-208 28-312 28z"
        />
      </SvgIcon>
    );
  })
);
