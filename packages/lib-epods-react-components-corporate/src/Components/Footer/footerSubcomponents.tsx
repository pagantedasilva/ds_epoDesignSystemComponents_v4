import { Button, useStyletron } from '@epo/epods-react-components';
import React from 'react';
import {
  expandableButtonStyle,
  footerContainer,
  footerContent,
  footerTextStyles,
  hrStyle,
  socialMediaInfo,
  sockerColumn,
  sockerContainer,
  sockerDynamicContainer,
  sockerHeadingsStyles,
  sockerSoMeIconsTextStyles,
  sockerTextStyles,
} from './styles';
import { FooterProps } from './types';
import { SocialMediaIcons } from '../SocialMediaIcons';

export const ExpandableColumn = (props) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [css] = useStyletron();
  const { text, options } = props;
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

export const SockerContainer = React.forwardRef<HTMLDivElement, FooterProps>((props) => {
  const { footerVariant = 'minimal', children } = props;
  const [useCss] = useStyletron();
  return (
    <div className={useCss(sockerDynamicContainer(footerVariant))}>
      <div className={useCss(sockerContainer)}>{children}</div>
    </div>
  );
});

export const SockerColumn = React.forwardRef<HTMLDivElement, FooterProps>((props) => {
  const { children } = props;
  const [useCss] = useStyletron();
  return <div className={useCss(sockerColumn)}>{children}</div>;
});

export const Heading = React.forwardRef<HTMLDivElement, FooterProps>((props) => {
  const { children } = props;
  const [useCss] = useStyletron();
  return <h3 className={useCss(sockerHeadingsStyles)}>{children}</h3>;
});

export const Separator = React.forwardRef<HTMLDivElement, FooterProps>(() => {
  const [useCss] = useStyletron();
  return <hr className={useCss(hrStyle)} />;
});

export const SocialMediaCombo = React.forwardRef<HTMLDivElement, FooterProps>(() => {
  const [useCss] = useStyletron();
  return <hr className={useCss(hrStyle)} />;
});

export const FooterContainer = React.forwardRef<HTMLDivElement, FooterProps>((props, ref) => {
  const { children, ...rest } = props;
  const [useCss] = useStyletron();
  return (
    <div className={useCss(footerContainer)} {...rest}>
      <div ref={ref} className={useCss(footerContent)}>
        {children}
      </div>
    </div>
  );
});

export const FooterContainerItem = React.forwardRef<HTMLDivElement, FooterProps>((props, ref) => {
  const { children, ...rest } = props;
  const [useCss] = useStyletron();
  return (
    <div className={useCss(footerTextStyles)} {...rest}>
      {children}
    </div>
  );
});
