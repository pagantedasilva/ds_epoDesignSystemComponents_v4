import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CorrespondingClaims'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M340.794 724.986l-70.616-84.986h483.646l-70.618 84.986 42.462 43.361 213.001-256.348-213.001-256.346-42.462 43.362 70.618 84.983h-483.646l70.616-84.983-42.46-43.362-213.003 256.346 213.003 256.348 42.46-43.361zM217 447.999h590l53.18 64-53.18 64h-590l-53.178-64 53.178-64z"
        />
      </SvgIcon>
    );
  })
);

export const CorrespondingClaims = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CorrespondingClaims'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M340.794 724.986l-70.616-84.986h483.646l-70.618 84.986 42.462 43.361 213.001-256.348-213.001-256.346-42.462 43.362 70.618 84.983h-483.646l70.616-84.983-42.46-43.362-213.003 256.346 213.003 256.348 42.46-43.361zM217 447.999h590l53.18 64-53.18 64h-590l-53.178-64 53.178-64z"
        />
      </SvgIcon>
    );
  })
);
