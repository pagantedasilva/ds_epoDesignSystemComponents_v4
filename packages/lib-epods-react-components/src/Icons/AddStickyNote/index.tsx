import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AddStickyNote'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M467.088 321.493v147.14h-136.816v86.733h136.816v147.142h89.83v-147.142h136.819v-86.733h-136.819v-147.14h-89.83zM895.999 358.4v403.2c0 72.96-61.44 134.4-134.4 134.4h-499.198c-72.96 0-134.4-61.44-134.4-134.4v-499.2c0-72.96 61.44-134.4 134.4-134.4h403.198l230.4 230.4zM750.079 808.604c38.4 0 59.319-20.124 59.319-58.524v-357.12h-47.799c-72.96 0-134.4-61.44-134.4-134.4v-47.027h-353.278c-38.4 0-60.282 20.147-60.282 58.547v480c0 38.4 21.882 58.524 60.282 58.524h476.158z"
        />
      </SvgIcon>
    );
  })
);

export const AddStickyNote = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AddStickyNote'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M467.088 321.493v147.14h-136.816v86.733h136.816v147.142h89.83v-147.142h136.819v-86.733h-136.819v-147.14h-89.83zM895.999 358.4v403.2c0 72.96-61.44 134.4-134.4 134.4h-499.198c-72.96 0-134.4-61.44-134.4-134.4v-499.2c0-72.96 61.44-134.4 134.4-134.4h403.198l230.4 230.4zM750.079 808.604c38.4 0 59.319-20.124 59.319-58.524v-357.12h-47.799c-72.96 0-134.4-61.44-134.4-134.4v-47.027h-353.278c-38.4 0-60.282 20.147-60.282 58.547v480c0 38.4 21.882 58.524 60.282 58.524h476.158z"
        />
      </SvgIcon>
    );
  })
);
