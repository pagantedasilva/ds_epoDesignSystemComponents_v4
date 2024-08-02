import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'EmailSuccessfulSubmission'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="983" />
      </SvgIcon>
    );
  })
);

export const EmailSuccessfulSubmission = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'EmailSuccessfulSubmission'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="983" />
      </SvgIcon>
    );
  })
);
