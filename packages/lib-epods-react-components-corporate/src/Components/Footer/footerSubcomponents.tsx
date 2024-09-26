import { useStyletron } from '@epo/epods-react-components';
import React from 'react';
import { SocialMediaIcons } from '../SocialMediaIcons';
import {
  expandableButtonStyle,
  footerContainer,
  footerContent,
  footerTextStyles,
  hrStyle,
  socialMediaInfo,
  preFooterColumn,
  preFooterContainer,
  preFooterContainerWrapper,
  preFooterExpandableSection,
  preFooterHeadingsStyles,
  preFooterSoMeIconsTextStyles,
  preFooterTextStyles,
} from './styles';
import { FooterProps } from './types';
import {Button} from '../Button'

export const ExpandableColumn = (props) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [css] = useStyletron();
  const { text, children } = props;
  return (
    <PreFooterColumn>
      {/* Los PreFooterColumn se DEBEN contribuir desde la historia */}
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
      {/* {options.map((option, index) => (
        <span key={index} className={css(preFooterTextStyles(isOpen))}>
          {option.text}
        </span>
      ))} */}
      <div className={css(preFooterExpandableSection(isOpen))}>{children}</div>
      <Separator />
    </PreFooterColumn>
  );
};

export const ExpandableColumnItems = (props) => {
  const { children, ...rest } = props;
  const [css] = useStyletron();

  return (
    <span {...rest} className={css(preFooterTextStyles)}>
      {children}
    </span>
  );
};

export const HeadingsSecondColumn = (props) => {
  const { children } = props;

  return <PreFooterColumn>{children}</PreFooterColumn>;
};

export const HeadingsSecondColumnItem = (props) => {
  const { children } = props;

  return (
    <>
      <Heading>{children}</Heading>
      <Separator />
    </>
  );
};

export const SoMeCombosColumn = (props) => {
  const { soMeCombos } = props;
  const [css] = useStyletron();

  return (
    <PreFooterColumn>
      {soMeCombos.map((soMeCombo, index) => (
        <div key={index} className={css(socialMediaInfo)}>
          <span style={{ height: '40px', width: '40px' }}>
            <SocialMediaIcons soMeIconsVariant={soMeCombo.soMeIconsVariant} />
          </span>
          <span className={css(preFooterSoMeIconsTextStyles)}>{soMeCombo.text}</span>
        </div>
      ))}
    </PreFooterColumn>
  );
};

export const PreFooterContainer = React.forwardRef<HTMLDivElement, FooterProps>((props) => {
  const { children } = props;
  const [useCss] = useStyletron();
  return (
    <div className={useCss(preFooterContainerWrapper)}>
      <div className={useCss(preFooterContainer)}>{children}</div>
    </div>
  );
});

export const PreFooterColumn = React.forwardRef<HTMLDivElement, FooterProps>((props) => {
  const { children } = props;
  const [useCss] = useStyletron();
  return <div className={useCss(preFooterColumn)}>{children}</div>;
});

export const Heading = React.forwardRef<HTMLDivElement, FooterProps>((props) => {
  const { children } = props;
  const [useCss] = useStyletron();
  return <h3 className={useCss(preFooterHeadingsStyles)}>{children}</h3>;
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
