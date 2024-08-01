import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'StickyNote'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 761.6v-403.2l-230.4-230.4h-403.2c-72.96 0-134.4 61.44-134.4 134.4v499.2c0 72.96 61.44 134.4 134.4 134.4h499.2c72.96 0 134.4-61.44 134.4-134.4zM809.395 750.080c0 38.4-20.915 58.524-59.315 58.524h-476.16c-38.4 0-60.282-20.124-60.282-58.524v-480c0-38.4 21.882-58.547 60.282-58.547h353.28v47.027c0 72.96 61.44 134.4 134.4 134.4h47.795v357.12z"
        />
      </SvgIcon>
    );
  })
);

export const StickyNote = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'StickyNote'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 761.6v-403.2l-230.4-230.4h-403.2c-72.96 0-134.4 61.44-134.4 134.4v499.2c0 72.96 61.44 134.4 134.4 134.4h499.2c72.96 0 134.4-61.44 134.4-134.4zM809.395 750.080c0 38.4-20.915 58.524-59.315 58.524h-476.16c-38.4 0-60.282-20.124-60.282-58.524v-480c0-38.4 21.882-58.547 60.282-58.547h353.28v47.027c0 72.96 61.44 134.4 134.4 134.4h47.795v357.12z"
        />
      </SvgIcon>
    );
  })
);
