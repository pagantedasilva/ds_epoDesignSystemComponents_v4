import React, { useState } from 'react';
import {
  Cookies,
  AcceptButton,
  ButtonSection,
  CheckboxSection,
  CookiesCheckbox,
  CookiesLink,
  CookiesLinksSection,
  Header,
  RejectButton,
  Text,
  TextSection,
} from '../index';
import { Button } from '../../Button';
import { CookiesProps } from '../types';

const playgroundContent = {
  headerText: 'We use cookies',
  text: 'We use cookies on our website to support technical features that enhance your user experience. We also use analytics. To watch videos on our website, you must accept YouTube cookies.',
  essentialCookiesLabel: 'Essential cookies',
  youtubeCookiesLabel: 'YouTube cookies (non-essential)',
  linkIntroText: 'For more information,',
  youtubePolicyLinkText: 'check YouTube’s privacy policy.',
  cookiesInfoLinkText: 'Access full information on cookies that we use',
  youtubePolicyLinkAddress: '#',
  cookiesInfoLinkAddress: '#',
  secondaryButtonText: 'Accept only essential',
  primaryButtonText: 'Accept all',
  reopenButtonText: 'Reopen cookies banner',
} as const;

export default {
  title: 'Modals/Cookies',
  component: Cookies,
};

export const PlaygroundLite = ({ ...args }: CookiesProps) => {
  const [isVisible, setIsVisible] = useState(true);
  const [youtubeCookiesChecked, setYoutubeCookiesChecked] = useState(false);
  const handleButtonClick = () => {
    setIsVisible(false);
  };

  return (
    <>
      {!isVisible && (
        <Button theme="primary" onClick={() => setIsVisible(true)}>
          {playgroundContent.reopenButtonText}
        </Button>
      )}
      {isVisible && (
        <Cookies>
          <TextSection>
            <Header>{playgroundContent.headerText}</Header>
            <Text>{playgroundContent.text}</Text>
            <CheckboxSection>
              <CookiesCheckbox checked disabled>
                {playgroundContent.essentialCookiesLabel}
              </CookiesCheckbox>
              <CookiesCheckbox
                checked={youtubeCookiesChecked}
                onChange={(event) => setYoutubeCookiesChecked(event.target.checked)}
              >
                {playgroundContent.youtubeCookiesLabel}
              </CookiesCheckbox>
            </CheckboxSection>
            <CookiesLinksSection>
              <CookiesLink introText={playgroundContent.linkIntroText} url={playgroundContent.youtubePolicyLinkAddress}>
                {playgroundContent.youtubePolicyLinkText}
              </CookiesLink>
              <CookiesLink url={playgroundContent.cookiesInfoLinkAddress}>
                {playgroundContent.cookiesInfoLinkText}
              </CookiesLink>
            </CookiesLinksSection>
          </TextSection>
          <ButtonSection>
            <RejectButton clickAction={() => handleButtonClick()}>{playgroundContent.secondaryButtonText}</RejectButton>
            <AcceptButton clickAction={() => handleButtonClick()}>{playgroundContent.primaryButtonText}</AcceptButton>
          </ButtonSection>
        </Cookies>
      )}
    </>
  );
};
