import React from 'react';
import { CookieLayer, CookieLayerContainer } from '../index';
import { CookieLayerProps } from '../types';
import { argTypes } from './config/argTypes';
import { TextSection, Header, Text, ButtonSection, SecondaryButton, PrimaryButton, CookiesInfoLink } from '../cookieLayerSubcomponents';
import { Link } from '@epo/epods-react-components/src/Components/Link';
import { linkStyle } from '../styles';
import { useStyletron } from '@epo/epods-react-components/src/Themes';

export default {
  title: 'Components&Patterns/CookieLayer',
  component: CookieLayer,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = ({ ...args }: CookieLayerProps) => {

  const headerText = 'We use cookies  H4';
  const text = 'We use cookies on our website to support technical features that enhance your user experience. We also use analytics. By clicking the Accept button, you agree to us doing so.';
  const linkText = 'Access full information on cookies that we use';
  const linkAddress = '#';
  const secondaryButtonText = 'No, thanks';
  const primaryButtonText = 'Accept';

  const handleSecondaryButtonClick = () => {};
  const handlePrimaryButtonClick = () => {};

  const [css] = useStyletron();

  return (
    <CookieLayer>
      <TextSection>
        <Header>{headerText}</Header>
        <Text>{text}</Text>
        <CookiesInfoLink className={css(linkStyle)}>{linkText}</CookiesInfoLink> 
      </TextSection>
      <ButtonSection>
        <SecondaryButton onClick={handleSecondaryButtonClick}>{secondaryButtonText}</SecondaryButton>
        <PrimaryButton onClick={handlePrimaryButtonClick}>{primaryButtonText}</PrimaryButton>
      </ButtonSection>
    </CookieLayer>
  );
};
