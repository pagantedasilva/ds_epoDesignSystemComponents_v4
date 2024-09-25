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

import {
  defaultFooterOptions,
  defaultExpandableHeading,
  defaultExpandableHeadingOptions,
  defaultColumn2Headings,
  defaultSoMeCombos,
} from './storybook/config/argTypes';

export const ExpandableColumn = (props) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [css] = useStyletron();
  const { text, options} = props;
  return (
    <SockerColumn>
      {/* Los SockerColumn se DEBEN contribuir desde la historia */}
      <div className="d-flex align-items-center justify-content-between w-100">
        <Heading>{text}</Heading>
        <Button
          onlyIcon
          theme="secondary"
          shape="pill"
          iconBefore={isOpen ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
          className={css(expandableButtonStyle)}
          onClick={() => {
            setIsOpen(!isOpen);
          }}
        />
      </div>
      {options.map((option, index) => (
        <span key={index} className={css(sockerTextStyles(isOpen))}>
          {option.text}
        </span>
      ))}
      <Separator />
    </SockerColumn>
  );
};

export const HeadingsSecondColumn = (props) => {
  const { headings } = props;

  return (
    <SockerColumn>
      {headings.map((heading, index) => (
        <>
          <Heading key={index}>{heading.text}</Heading>
          <Separator />
        </>
      ))}
    </SockerColumn>
  );
};

export const SoMeCombosColumn = (props) => {
  const { soMeCombos } = props;
  const [css] = useStyletron();

  return (
    <SockerColumn>
      {soMeCombos.map((soMeCombo, index) => (
        <div key={index} className={css(socialMediaInfo)}>
          <span style={{ height: '40px', width: '40px' }}>
            <SocialMediaIcons soMeIconsVariant={soMeCombo.soMeIconsVariant} />
          </span>
          <span className={css(sockerSoMeIconsTextStyles)}>{soMeCombo.text}</span>
        </div>
      ))}
    </SockerColumn>
  );
};

export const Footer = React.forwardRef<HTMLDivElement, FooterProps>((props, ref) => {
  const {
    footerVariant = 'minimal',
    footerOptions = defaultFooterOptions,
    expandableHeading = defaultExpandableHeading,
    expandableHeadingOptions = defaultExpandableHeadingOptions,
    column2Headings = defaultColumn2Headings,
    column3SoMeCombos = defaultSoMeCombos,
    ...rest
  } = props;
  const [useCss] = useStyletron();

  return (
    <>
      <SockerDynamicContainer footerVariant={footerVariant}>
        <SockerContainer>
          <ExpandableColumn text={expandableHeading} options={expandableHeadingOptions} />
          <HeadingsSecondColumn headings={column2Headings} />
          <SoMeCombosColumn soMeCombos={column3SoMeCombos} />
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
