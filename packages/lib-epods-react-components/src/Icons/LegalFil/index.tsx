import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LegalFil'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 85.333c-235.642 0-426.667 191.027-426.667 426.667 0 235.642 191.025 426.667 426.667 426.667 235.639 0 426.667-191.025 426.667-426.667 0-235.639-191.027-426.667-426.667-426.667zM290.375 676.177v-334.848h198.658v50.176h-139.266v284.672h-59.392zM543.108 676.177v-334.848h206.848v50.176h-147.456v98.816h120.32v50.176h-120.32v85.504h142.336v50.176h-201.728z"
        />
      </SvgIcon>
    );
  })
);

export const LegalFil = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LegalFil'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 85.333c-235.642 0-426.667 191.027-426.667 426.667 0 235.642 191.025 426.667 426.667 426.667 235.639 0 426.667-191.025 426.667-426.667 0-235.639-191.027-426.667-426.667-426.667zM290.375 676.177v-334.848h198.658v50.176h-139.266v284.672h-59.392zM543.108 676.177v-334.848h206.848v50.176h-147.456v98.816h120.32v50.176h-120.32v85.504h142.336v50.176h-201.728z"
        />
      </SvgIcon>
    );
  })
);
