import React, { ReactNode } from 'react';
import { withPermissions } from './withPermissions';

class OCComponent<P> extends React.Component<{ children: ReactNode }> {
  // interface AllowActions
  render() {
    return this.props.children;
  }
}

export const WithAuth = withPermissions(OCComponent);
