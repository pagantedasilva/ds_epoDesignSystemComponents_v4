import { useStyletron } from '@epo/epods-react-components';
import React from 'react';
import { CookieLayerProps, CookieLayerLinkProps, CookieLayerButtonProps } from './types';
import { Button } from '../Button';
import { Link } from '../Link';
import {
  cookieLayerContainerWrapper,
  cookieLayerContainer,
  textSection,
  header,
  text,
  buttonSection,
  secondaryButton,
  primaryButton,
  cookiesInfoLink,
} from './styles';
import { ForwardedGenericSubcomponent } from './utils';

export const CookieLayerContainer = React.forwardRef<HTMLDivElement, CookieLayerProps>((props, ref) => {
  const { children } = props;
  const [css] = useStyletron();
  return (
    <div ref={ref} className={css(cookieLayerContainerWrapper)}>
      <div className={css(cookieLayerContainer)}>{children}</div>
    </div>
  );
});

export const TextSection = React.forwardRef<HTMLDivElement, CookieLayerProps>((props, ref) => (
  <ForwardedGenericSubcomponent as="div" ref={ref} styleObject={textSection} {...props} />
));

export const Header = React.forwardRef<HTMLHeadingElement, CookieLayerProps>((props, ref) => (
  <ForwardedGenericSubcomponent as="h4" ref={ref} className="mt-0 mb-0" styleObject={header} {...props} />
));

export const Text = React.forwardRef<HTMLDivElement, CookieLayerProps>((props, ref) => (
  <ForwardedGenericSubcomponent as="div" ref={ref} styleObject={text} {...props} />
));

export const ButtonSection = React.forwardRef<HTMLDivElement, CookieLayerProps>((props, ref) => (
  <ForwardedGenericSubcomponent as="div" ref={ref} styleObject={buttonSection} {...props} />
));

export const CookiesInfoLink = React.forwardRef<HTMLDivElement, CookieLayerLinkProps>((props, ref) => {
  const { url: linkAddress, children } = props;
  const [css] = useStyletron();
  return (
    <div ref={ref}>
      <Link className={css(cookiesInfoLink)} href={linkAddress} size="normal">
        {children}
      </Link>
    </div>
  );
});

export const RejectButton = React.forwardRef<HTMLDivElement, CookieLayerButtonProps>((props, ref) => {
  const { clickAction, children } = props;
  const [css] = useStyletron();
  return (
    <Button ref={ref} className={css(secondaryButton)} theme="minimal-inverted" onClick={clickAction}>
      {children}
    </Button>
  );
});

export const AcceptButton = React.forwardRef<HTMLDivElement, CookieLayerButtonProps>((props, ref) => {
  const { clickAction, children } = props;
  const [css] = useStyletron();
  return (
    <Button ref={ref} className={css(primaryButton)} theme="inverted" onClick={clickAction}>
      {children}
    </Button>
  );
});
