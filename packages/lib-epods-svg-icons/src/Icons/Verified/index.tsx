import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const Verified = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Verified'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M981.333 512l-104.107 119.040 14.507 157.44-154.027 34.987-80.64 136.533-145.067-62.293-145.067 62.293-80.64-136.107-154.027-34.56 14.507-157.867-104.107-119.467 104.107-119.040-14.507-157.867 154.027-34.987 80.64-136.107 145.067 62.72 145.067-62.293 80.64 136.107 154.027 34.987-14.507 157.44 104.107 119.040zM430.507 310.613l-162.133 162.56 63.147 63.147 98.987-99.413 249.6 250.453 63.147-63.147-312.747-313.6z" />
      </SvgIcon>
    );
  })
);
