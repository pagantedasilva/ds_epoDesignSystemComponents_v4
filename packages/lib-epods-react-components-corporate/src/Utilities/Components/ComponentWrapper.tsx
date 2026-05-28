import React, { ReactHTML } from 'react';

export const HTML_ELEMENTS_MAP = {
  DIV: 'div',
  SPAN: 'span',
  SECTION: 'section',
  ARTICLE: 'article',
  ASIDE: 'aside',
  HEADER: 'header',
  FOOTER: 'footer',
  MAIN: 'main',
  NAV: 'nav',
  UL: 'ul',
  OL: 'ol',
  LI: 'li',
  P: 'p',
  H1: 'h1',
  H2: 'h2',
  H3: 'h3',
  H4: 'h4',
  H5: 'h5',
  H6: 'h6',
  BUTTON: 'button',
  LABEL: 'label',
  FORM: 'form',
  FIGURE: 'figure',
  FIGCAPTION: 'figcaption',
} as const;

export type ComponentWrapperTag = keyof ReactHTML;

export type ComponentWrapperProps<T extends HTMLElement = HTMLElement> = React.HTMLAttributes<T> & {
  $as?: ComponentWrapperTag;
};

export const ComponentWrapper = React.forwardRef(
  <T extends HTMLElement = HTMLElement>(props: ComponentWrapperProps<T>, ref: React.ForwardedRef<T>) => {
    const { $as = HTML_ELEMENTS_MAP.DIV, ...rest } = props;
    return React.createElement($as, { ...rest, ref });
  }
);
