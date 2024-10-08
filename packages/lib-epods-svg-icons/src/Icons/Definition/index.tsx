import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const Definition = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Definition'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M854.85 856.978v-689.956h-685.7v689.956h685.7zM88.228 937.901v-851.802h847.543v851.802h-847.543zM341.393 264.978v484.658h129.687c74.107 0 131.911-20.010 173.409-60.026s62.252-100.045 62.252-180.080c0-80.528-20.505-141.544-61.51-183.042-41.006-41.009-97.575-61.506-169.705-61.506h-134.132zM427.356 334.637h37.795c48.91 0 86.705 14.081 113.385 42.24 26.679 28.656 40.018 72.872 40.018 132.652 0 59.284-13.34 102.514-40.018 129.687s-64.474 40.757-113.385 40.757h-37.795v-345.337z" />
      </SvgIcon>
    );
  })
);
