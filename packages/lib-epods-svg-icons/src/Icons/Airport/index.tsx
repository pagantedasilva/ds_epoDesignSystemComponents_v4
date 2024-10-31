import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const Airport = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Airport'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M638.72 771.413c-5.973 21.76-28.587 34.987-50.347 29.013l-145.067-38.827-189.44 175.787-52.48-14.080 113.493-195.84-136.107-36.267-53.76 41.813-39.68-10.667 70.827-122.88 453.12 121.173c22.187 6.4 34.987 29.013 29.44 50.773zM896 597.333l-42.667-85.333h-213.333l-42.667 85.333 42.667 42.667h85.333v85.333h42.667v-85.333h85.333l42.667-42.667zM938.667 170.667v-85.333h-853.333v85.333h554.667v298.667h213.333v-298.667h85.333z" />
      </SvgIcon>
    );
  })
);
