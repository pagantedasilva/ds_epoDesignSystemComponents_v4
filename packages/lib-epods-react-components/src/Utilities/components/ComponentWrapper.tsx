import React, { ReactHTML } from 'react';

export const HTML_ELEMENTS_MAP = {
  DIV: 'div',
  UL: 'ul',
  NAV: 'nav',
} as const;

export const ComponentWrapper = React.forwardRef(
  <T extends HTMLElement = HTMLElement>(
    props: React.HTMLAttributes<T> & { $as?: keyof ReactHTML },
    ref: React.ForwardedRef<T>
  ) => {
    const { $as = HTML_ELEMENTS_MAP.DIV, ...rest } = props;
    return React.createElement($as, { ...rest, ref });
  }
);
