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
import { generateSubcomponent } from './utils';

export const CookieLayerContainer = generateSubcomponent(cookieLayerContainerWrapper);
export const TextSection = generateSubcomponent(textSection);
export const Header = generateSubcomponent(header);
export const Text = generateSubcomponent(text);
export const CookiesInfoLink = React.forwardRef<HTMLDivElement, CookieLayerProps>((props, ref) => {
  const { children } = props;
  const [css] = useStyletron();
  return (
    <div ref={ref}>
      <Link className={css(cookiesInfoLink)}>{children}</Link>
    </div>
  );
});
export const ButtonSection = generateSubcomponent(buttonSection);
export const RejectButton = React.forwardRef<HTMLDivElement, CookieLayerProps>((props, ref) => {
  const { children } = props;
  const [css] = useStyletron();
  return (
    <Button ref={ref} className={css(secondaryButton)} theme="minimal-inverted">
      {children}
    </Button>
  );
});
export const AcceptButton = React.forwardRef<HTMLDivElement, CookieLayerProps>((props, ref) => {
  const { children } = props;
  const [css] = useStyletron();
  return (
    <Button ref={ref} className={css(primaryButton)} theme="inverted">
      {children}
    </Button>
  );
});
