import { useStyletron } from '@epo/epods-react-components/src/Themes';
import React, { useState } from 'react';
import {
  AcceptButton,
  ButtonSection,
  CookiesInfoLink,
  Header,
  RejectButton,
  Text,
  TextSection,
} from '../cookieLayerSubcomponents';
import { CookieLayer } from '../index';
import { linkStyle } from '../styles';
import { CookieLayerProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Components&Patterns/CookieLayer',
  component: CookieLayer,
  argTypes: argTypes,
  // args: {
  //   story: 'prod',
  // },
};

export const PlaygroundLite = ({ ...args }: CookieLayerProps) => {
  const headerText = 'We use cookies  H4';
  const text =
    'We use cookies on our website to support technical features that enhance your user experience. We also use analytics. By clicking the Accept button, you agree to us doing so.';
  const linkText = 'Access full information on cookies that we use';
  const linkAddress = '#';
  const secondaryButtonText = 'No, thanks';
  const primaryButtonText = 'Accept';

  const [isVisible, setIsVisible] = useState(true);

  const handleButtonClick = (action: 'accept' | 'reject') => {
    setIsVisible(false);
    console.log(`Cookies ${action}ed`);
  };

  const [css] = useStyletron();
  if (!isVisible) {
    return <></>;
  }

  return (
    <CookieLayer>
      <TextSection>
        <Header>{headerText}</Header>
        <Text>
          {text} 
        </Text>
        <CookiesInfoLink className={css(linkStyle)} linkAddress={linkAddress}>
          {linkText}
        </CookiesInfoLink>
      </TextSection>
      <ButtonSection>
        <RejectButton onClick={() => handleButtonClick('reject')}>{secondaryButtonText}</RejectButton>
        <AcceptButton onClick={() => handleButtonClick('accept')}>{primaryButtonText}</AcceptButton>
      </ButtonSection>
    </CookieLayer>
  );
};
