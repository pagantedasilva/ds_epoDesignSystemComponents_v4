import { useStyletron } from '@epo/epods-react-components';
import React from 'react';
import * as meta from '../../meta-data.json';
import {
  CookieLayerContainer,
  TextSection,
  Header,
  Text,
  ButtonSection,
  CookiesInfoLink,
  RejectButton,
  AcceptButton,
} from './cookieLayerSubcomponents';
import { cookieLayerContainer, cookieLayerContainerWrapper } from './styles';
import { CookieLayerProps } from './types';

export type ScratchComponentProps = {
  children?: React.ReactNode;
} & React.ComponentPropsWithRef<'span'>;

export const CookieLayer = React.forwardRef<HTMLDivElement, CookieLayerProps>((props, ref) => {
  const { children, ...rest } = props;

  const [useCss] = useStyletron();

  return (
    <div
      className={useCss(cookieLayerContainerWrapper)}
      ref={ref}
      {...rest}
      data-epo={`epo-cookielayer-${meta.version}`}
      {...{ part: `epo-cookielayer-${meta.version}` }}
    >
      <div className={useCss(cookieLayerContainer)}>{children}</div>
    </div>
  );
});

export { CookieLayerContainer, TextSection, Header, Text, ButtonSection, CookiesInfoLink, RejectButton, AcceptButton };
