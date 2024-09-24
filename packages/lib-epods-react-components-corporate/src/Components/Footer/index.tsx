import { useStyletron } from '@epo/epods-react-components';
import React from 'react';
import { SocialMediaIcons } from '../SocialMediaIcons';
import { FooterContainer, Heading, Separator, SockerColumn, SockerContainer, SockerDynamicContainer } from './footerSubcomponents';
import { column1Options, column2Options, column3Options, footerOptions } from './links';
import {
  footerContent,
  footerTextStyles,
  socialMediaInfo,
  sockerSoMeIconsTextStyles,
  sockerTextStyles
} from './styles';
import { FooterProps } from './types';

export const Footer = React.forwardRef<HTMLDivElement, FooterProps>((props, ref) => {
  const { footerVariant = 'minimal', ...rest } = props;
  const [useCss] = useStyletron();

  return (
    <>
      <SockerDynamicContainer footerVariant={footerVariant}>
        <SockerContainer>
          <SockerColumn>
            <Heading>Services & support</Heading>
            <Separator />
            {column1Options.map((option, index) => (
              <span key={index} className={useCss(sockerTextStyles)}>
                {option.text}
              </span>
            ))}
          </SockerColumn>
          <SockerColumn>
            {column2Options.map((option, index) => (
              <>
                <Heading key={index}>{option.text}</Heading>
                <Separator />
              </>
            ))}
          </SockerColumn>
          <SockerColumn>
            {column3Options.map((option, index) => (
              <div key={index} className={useCss(socialMediaInfo)}>
                <span style={{ height: '40px', width: '40px' }}>
                  <SocialMediaIcons soMeIconsVariant={option.soMeIconsVariant}  />
                </span>
                <span className={useCss(sockerSoMeIconsTextStyles)}>{option.text}</span>
              </div>
            ))}
          </SockerColumn>
        </SockerContainer>
      </SockerDynamicContainer>

      <FooterContainer>
        <div ref={ref} className={useCss(footerContent)} {...rest}>
          {footerOptions[footerVariant].map((footerOption, index) => (
            <div key={index} className={useCss(footerTextStyles)}>
              {footerOption.text}
            </div>
          ))}
        </div>
      </FooterContainer>
    </>
  );
});
