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
  preFooterExpandableHeadingsStyles,
  preFooterLinkedHeadingsStyles,
  preFooterSoMeIconsTextStyles,
  preFooterTextStyles,
  footerRow,
  optionsColors,
} from './styles';
import { FooterProps, SoMeIconsVariant } from './types';
import { Button } from '../Button';
import { Link } from '@epo/epods-react-components/src/Components/Link';

export const PreFooterContainer = React.forwardRef<HTMLDivElement, FooterProps>((props, ref) => {
  const { children } = props;
  const [useCss] = useStyletron();
  return (
    <div ref={ref} className={useCss(preFooterContainerWrapper)}>
      <div className={useCss(preFooterContainer)}>{children}</div>
    </div>
  );
});

export const PreFooterColumn = React.forwardRef<HTMLDivElement, FooterProps>((props, ref) => {
  const { children } = props;
  const [useCss] = useStyletron();
  return (
    <div ref={ref} className={useCss(preFooterColumn)}>
      {children}
    </div>
  );
});

export const ExpandableColumn = React.forwardRef<HTMLDivElement, FooterProps>((props, ref) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [css] = useStyletron();
  const { heading, children } = props;
  return (
    <PreFooterColumn ref={ref}>
      <div
        className="d-flex align-items-center justify-content-between w-100"
        onClick={() => {
          setIsOpen(!isOpen);
        }}
      >
        <ExpandableHeading>{heading}</ExpandableHeading>
        <Button
          onlyIcon
          theme="secondary"
          shape="pill"
          iconBefore={isOpen ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
          className={css(expandableButtonStyle)}
        />
      </div>
      <div className={css(preFooterExpandableSection(isOpen))}>{children}</div>
      <Separator />
    </PreFooterColumn>
  );
});

export const ExpandableHeading = (props) => {
  const { children } = props;
  const [css] = useStyletron();
  return <h3 className={css(preFooterExpandableHeadingsStyles)}>{children}</h3>;
};

export const ExpandableColumnItem = React.forwardRef<HTMLDivElement, FooterProps>((props, ref) => {
  const { link, children, ...rest } = props;
  const [css] = useStyletron();
  return (
    <span ref={ref} {...rest} className={css(preFooterTextStyles)}>
      <Link href={link} className={css(optionsColors)}>{children}</Link>
    </span>
  );
});

export const LinkedHeading = (props, ref) => {
  const { link, children } = props;
  const [css] = useStyletron();
  return (
    <h3 className={css(preFooterLinkedHeadingsStyles)}>
      <Link style={{color: 'white', fontWeight: '600'}} href={link} >{children}</Link>
    </h3>
  );
};

export const Separator = () => {
  const [useCss] = useStyletron();
  return <hr className={useCss(hrStyle)} />;
};

export const HeadingsSecondColumn = React.forwardRef<HTMLDivElement, FooterProps>((props, ref) => {
  const { children } = props;
  return <PreFooterColumn ref={ref}>{children}</PreFooterColumn>;
});

export const HeadingsSecondColumnItem = React.forwardRef<HTMLDivElement, FooterProps>((props, ref) => {
  const { children } = props;
  return (
    <>
      <LinkedHeading ref={ref}>{children}</LinkedHeading>
      <Separator />
    </>
  );
});

export const SoMeCombosColumn = React.forwardRef<HTMLDivElement, FooterProps>((props, ref) => {
  const { children } = props;
  return <PreFooterColumn ref={ref}>{children}</PreFooterColumn>;
});

export const SoMeCombo = React.forwardRef<HTMLDivElement, FooterProps>((props, ref) => {
  const { soMeIconsVariant, link, children } = props;
  const [css] = useStyletron();
  return (
    <div ref={ref} className={css(socialMediaInfo)}>
      <span style={{ height: '40px', width: '40px' }}>
        <SocialMediaIcons soMeIconsVariant={soMeIconsVariant as SoMeIconsVariant} />
      </span>
      <Link href={link}>
        <span className={css(preFooterSoMeIconsTextStyles)}>
          {children}
        </span>
      </Link>
    </div>
  );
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
  const {link, children} = props;
  const [useCss] = useStyletron();
  return (
    <div ref={ref} className={useCss(footerRow)}>
      <Link href={link}>
          <span className={useCss(footerTextStyles)}>{children}</span>
        </Link>
    </div>
  );
});
