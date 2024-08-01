import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FinanceFill'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 85.333c-235.642 0-426.667 191.027-426.667 426.667 0 235.642 191.025 426.667 426.667 426.667 235.639 0 426.667-191.025 426.667-426.667 0-235.639-191.027-426.667-426.667-426.667zM353.875 676.177v-334.848h59.392v139.776h121.854v50.176h-121.854v94.72h142.846v50.176h-202.238zM610.607 676.177v-334.848h59.392v334.848h-59.392z"
        />
      </SvgIcon>
    );
  })
);

export const FinanceFill = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FinanceFill'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 85.333c-235.642 0-426.667 191.027-426.667 426.667 0 235.642 191.025 426.667 426.667 426.667 235.639 0 426.667-191.025 426.667-426.667 0-235.639-191.027-426.667-426.667-426.667zM353.875 676.177v-334.848h59.392v139.776h121.854v50.176h-121.854v94.72h142.846v50.176h-202.238zM610.607 676.177v-334.848h59.392v334.848h-59.392z"
        />
      </SvgIcon>
    );
  })
);
