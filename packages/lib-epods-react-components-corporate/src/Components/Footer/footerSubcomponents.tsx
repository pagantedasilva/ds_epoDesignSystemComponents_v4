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
import { Button } from '../Button';
import { Link } from '@epo/epods-react-components/src/Components/Link';

export const ExpandableColumn = (props) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [css] = useStyletron();
  const { text, children } = props;
  return (
    <PreFooterColumn>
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
      <div className={css(preFooterExpandableSection(isOpen))}>{children}</div>
      <Separator />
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

export const ExpandableColumnItems = (props) => {
  const { children, ...rest } = props;
  const [css] = useStyletron();
  return (
    <span {...rest} className={css(preFooterTextStyles)}>
      {children}
    </span>
  );
};

export const Separator = React.forwardRef<HTMLDivElement, FooterProps>(() => {
  const [useCss] = useStyletron();
  return <hr className={useCss(hrStyle)} />;
});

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
  const { children } = props;
  return <PreFooterColumn>{children}</PreFooterColumn>;
};

export const SomeCombo = (props) => {
  const [css] = useStyletron();
  return (
    <div className={css(socialMediaInfo)}>
      <span style={{ height: '40px', width: '40px' }}>
        <SocialMediaIcons soMeIconsVariant={JSON.parse(props.children).soMeIconsVariant} />
      </span>
      <span className={css(preFooterSoMeIconsTextStyles)}>{JSON.parse(props.children).text}</span>
    </div>
  );
};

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
  const [useCss] = useStyletron();
  return (
    <div className={useCss(footerTextStyles)}>
      <Link href={JSON.parse(props.children).link}>{JSON.parse(props.children).text}</Link>
    </div>
  );
});
