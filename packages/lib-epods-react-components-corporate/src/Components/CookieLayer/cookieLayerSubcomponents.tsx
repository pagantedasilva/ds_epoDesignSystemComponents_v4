import { useStyletron } from '@epo/epods-react-components';
import React from 'react';
import { CookieLayerProps } from './types';
import { Button } from '../Button';
import { Link } from '@epo/epods-react-components/src/Components/Link';
import {
  cookieLayerContainerWrapper,
  textSection,
  header,
  text,
  buttonSection,
  secondaryButton,
  primaryButton,
  cookiesInfoLink,
} from './styles';

export const CookieLayerContainer = React.forwardRef<HTMLDivElement, CookieLayerProps>((props, ref) => {
  const { children } = props;
  const [css] = useStyletron();
  return (
    <div ref={ref} className={css(cookieLayerContainerWrapper)}>
      {children}
    </div>
  );
});

export const TextSection = React.forwardRef<HTMLDivElement, CookieLayerProps>((props, ref) => {
  const { children } = props;
  const [css] = useStyletron();
  return (
    <div ref={ref} className={css(textSection)}>
      {children}
    </div>
  );
});

export const Header = React.forwardRef<HTMLDivElement, CookieLayerProps>((props, ref) => {
  const { children } = props;
  const [css] = useStyletron();
  return (
    <div ref={ref} className={css(header)}>
      {children}
    </div>
  );
});

export const Text = React.forwardRef<HTMLDivElement, CookieLayerProps>((props, ref) => {
  const { children } = props;
  const [css] = useStyletron();
  return (
    <div ref={ref} className={css(text)}>
      {children}
    </div>
  );
});

export const CookiesInfoLink = React.forwardRef<HTMLDivElement, CookieLayerProps>((props, ref) => {
  const { children } = props;
  const [css] = useStyletron();
  return (
    <div ref={ref}>
      <Link className={css(cookiesInfoLink)}>{children}</Link>
    </div>
  );
});

export const ButtonSection = React.forwardRef<HTMLDivElement, CookieLayerProps>((props, ref) => {
  const { children } = props;
  const [css] = useStyletron();
  return (
    <div ref={ref} className={css(buttonSection)}>
      {children}
    </div>
  );
});

export const SecondaryButton = React.forwardRef<HTMLDivElement, CookieLayerProps>((props, ref) => {
  const { children } = props;
  const [css] = useStyletron();
  return (
    <Button ref={ref} className={css(secondaryButton)} theme="secondary">
      {children}
    </Button>
  );
});

export const PrimaryButton = React.forwardRef<HTMLDivElement, CookieLayerProps>((props, ref) => {
  const { children } = props;
  const [css] = useStyletron();
  return (
    <Button ref={ref} className={css(primaryButton)} theme="inverted">
      {children}
    </Button>
  );
});
