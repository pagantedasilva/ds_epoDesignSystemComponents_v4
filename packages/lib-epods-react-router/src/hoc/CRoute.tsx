import React from 'react';
import { BrowserRouter as Router, Route, Redirect, RouteProps } from 'react-router-dom';

type Props = {
  /**
   * allowed: define whether there are permissions to see a view
   */
  allowed?: boolean; //allowedRoles
  /**
   * denied: to display component when allowed is false
   */
  denied?: any;
  /**
   * redirect: url to redirect
   */
  redirect?: string; // reDirect
};

const withRoute = (WrapperComponent: any) => {
  return class WithAuth<P> extends React.Component<P & Props & RouteProps> {
    checkPermissions(): boolean {
      const { allowed } = this.props;
      return allowed === false ? false : true;
    }

    render() {
      const { denied, redirect, exact, ...rest } = this.props;

      if (!('allowed' in this.props)) {
        return <WrapperComponent {...rest} />;
      }

      if (this.checkPermissions()) {
        return <WrapperComponent {...rest} />;
      } else {
        if (redirect) {
          return <Redirect to={'' + redirect} />;
        }
        return denied ? denied : null;
      }
    }
  };
};

export const CRoute = withRoute(Route);
export const CRedirect = withRoute(Redirect);

/*
<CRoute allowed={false} path='/Admin' denied={<CRedirect allowed={false} to={'/Foo'} redirect='/Bar' />} />
*/
