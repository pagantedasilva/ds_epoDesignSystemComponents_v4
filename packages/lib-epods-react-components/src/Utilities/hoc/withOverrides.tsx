import React from 'react';

import { Overrides } from 'baseui/overrides';
import {mergeAllOverrides} from '../utils/Funtions/baseWebOverrides'

export function withOverrides<TProps>(
  Component: React.ComponentType<TProps>,
  additionalOverrides?: (props: TProps) => Overrides<unknown>,
) {
  const allOverrides = (props: TProps, additionalOverrides?: (props: TProps) => Overrides<unknown>) => {
    let processedOverrides = typeof additionalOverrides === 'function' ?
      additionalOverrides(props) : additionalOverrides

    return mergeAllOverrides(props, processedOverrides);
  }

  // @ts-ignore
  if (Component.render || (Component.prototype && Component.prototype.isReactComponent)) {
    return React.forwardRef<React.ComponentType<TProps>, TProps>(
      (props: TProps, ref) =>
        <Component {...props} overrides={allOverrides(props, additionalOverrides)} ref={ref} />
    );
  }

  return (props: TProps) =>
    <Component {...props} overrides={allOverrides(props, additionalOverrides)} />;
}