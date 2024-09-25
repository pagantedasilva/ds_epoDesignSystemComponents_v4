import { useStyletron } from '@epo/epods-react-components';
import React from 'react';
import { SocialMediaIcons } from '../SocialMediaIcons';
import {
  FooterContainer,
  Heading,
  Separator,
  SockerColumn,
  SockerContainer,
  SockerDynamicContainer,
} from './footerSubcomponents';
import { column1Options, column2Options, column3Options, footerOptions } from './links';
import {
  expandableButtonStyle,
  footerContent,
  footerTextStyles,
  socialMediaInfo,
  sockerSoMeIconsTextStyles,
  sockerTextStyles,
} from './styles';
import { FooterProps } from './types';
import { css } from '@storybook/theming';
import { Button } from '../Button';

export const ExandibleColumn = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [css] = useStyletron();
  return (
    <SockerColumn>
      {/* Los SockerColumn se DEBEN contribuir desde la historia */}
      <div className="d-flex align-items-center justify-content-between w-100">
        <Heading>Services & support</Heading>
        <Button
          onlyIcon
          theme="secondary"
          shape="pill"
          iconBefore={isOpen ? "keyboard_arrow_up": "keyboard_arrow_down"}
          className={css(expandableButtonStyle)}
          onClick={() => {
            setIsOpen(!isOpen);
          }}
        />
      </div>
      {column1Options.map((option, index) => (
        <span key={index} className={css(sockerTextStyles(isOpen))}>
          {option.text}
        </span>
      ))}
      <Separator />
    </SockerColumn>
  );
};

export const Footer = React.forwardRef<HTMLDivElement, FooterProps>((props, ref) => {
  const { footerVariant = 'minimal', ...rest } = props;
  const [useCss] = useStyletron();

  return (
    <>
      <SockerDynamicContainer footerVariant={footerVariant}>
        <SockerContainer>
          <ExandibleColumn></ExandibleColumn>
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
                  <SocialMediaIcons soMeIconsVariant={option.soMeIconsVariant} />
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
