import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RightPanelOpen'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M490.667 341.333v341.333l-170.667-170.667 170.667-170.667zM213.333 128c-23.467 0-43.555 8.354-60.267 25.067s-25.067 36.8-25.067 60.267v597.333c0 23.467 8.355 43.555 25.067 60.267s36.8 25.067 60.267 25.067h597.333c23.467 0 43.554-8.355 60.267-25.067s25.067-36.8 25.067-60.267v-597.333c0-23.467-8.354-43.554-25.067-60.267s-36.8-25.067-60.267-25.067h-597.333zM682.667 213.333h128v597.333h-128v-597.333zM597.333 213.333v597.333h-384v-597.333h384z"
        />
      </SvgIcon>
    );
  })
);

export const RightPanelOpen = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RightPanelOpen'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M490.667 341.333v341.333l-170.667-170.667 170.667-170.667zM213.333 128c-23.467 0-43.555 8.354-60.267 25.067s-25.067 36.8-25.067 60.267v597.333c0 23.467 8.355 43.555 25.067 60.267s36.8 25.067 60.267 25.067h597.333c23.467 0 43.554-8.355 60.267-25.067s25.067-36.8 25.067-60.267v-597.333c0-23.467-8.354-43.554-25.067-60.267s-36.8-25.067-60.267-25.067h-597.333zM682.667 213.333h128v597.333h-128v-597.333zM597.333 213.333v597.333h-384v-597.333h384z"
        />
      </SvgIcon>
    );
  })
);
