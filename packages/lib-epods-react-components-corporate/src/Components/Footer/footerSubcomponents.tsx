import { Button } from '../Button';
import { Link } from '@epo/epods-react-components/src/Components/Link';
import React from 'react';
import { SocialMediaIcons } from '../SocialMediaIcons';
import { useStyletron } from '@epo/epods-react-components';
import {
  expandableButtonStyle,
  footerContainer,
  footerContent,
  footerRow,
  footerTextStyles,
  hrStyle,
  preFooterColumn,
  preFooterContainer,
  preFooterContainerWrapper,
  preFooterExpandableHeadingsStyles,
  preFooterExpandableSection,
  preFooterLinkedHeadingsStyles,
  preFooterSoMeIconsTextStyles,
  expandableColumnItemStyles,
  socialMediaInfo,
} from './styles';
import { FooterSubcomponentsProps, SoMeComboProps, FooterLinkableSubcomponentsProps } from './types';

export const PreFooterContainer = React.forwardRef<HTMLDivElement, FooterSubcomponentsProps>((props, ref) => {
  const { children } = props;
  const [useCss] = useStyletron();
  return (
    <div ref={ref} className={useCss(preFooterContainerWrapper)}>
      <div className={useCss(preFooterContainer)}>{children}</div>
    </div>
  );
});

export const PreFooterColumn = React.forwardRef<HTMLDivElement, FooterSubcomponentsProps>((props, ref) => {
  const { children } = props;
  const [useCss] = useStyletron();
  return (
    <div ref={ref} className={useCss(preFooterColumn)}>
      {children}
    </div>
  );
});

export const ExpandableColumn = React.forwardRef<
  HTMLDivElement,
  FooterSubcomponentsProps & { heading: React.ReactNode }
>((props, ref) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [useCss] = useStyletron();
  const { heading, children } = props;
  return (
    <PreFooterColumn ref={ref}>
      <button
        className={`d-flex align-items-center justify-content-between w-100 ${useCss({ all: 'unset', cursor: 'pointer !important' })}`}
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
          className={useCss(expandableButtonStyle)}
        />
      </button>
      <div className={useCss(preFooterExpandableSection(isOpen))}>{children}</div>
      <Separator />
    </PreFooterColumn>
  );
});

export const ExpandableHeading = (props) => {
  const { children } = props;
  const [useCss] = useStyletron();
  return <div className={useCss(preFooterExpandableHeadingsStyles)}>{children}</div>;
};

export const ExpandableColumnItem = React.forwardRef<HTMLDivElement, FooterLinkableSubcomponentsProps>((props, ref) => {
  const { href, children, ...rest } = props;
  const [useCss] = useStyletron();
  return (
    <span ref={ref} {...rest} className={useCss(expandableColumnItemStyles)}>
      <Link href={href} className={useCss(expandableColumnItemStyles)}>
        {children}
      </Link>
    </span>
  );
});

export const LinkedHeading = (props, ref): FooterLinkableSubcomponentsProps => {
  const { href, children } = props;
  const [useCss] = useStyletron();
  return (
    <div className={useCss(preFooterLinkedHeadingsStyles)}>
      <Link style={{ color: 'var(--epods--color-text-inverted)', fontWeight: '600' }} href={href}>
        {children}
      </Link>
    </div>
  );
};

export const Separator = () => {
  const [useCss] = useStyletron();
  return <hr className={useCss(hrStyle)} />;
};

export const HeadingsSecondColumn = React.forwardRef<HTMLDivElement, FooterSubcomponentsProps>((props, ref) => {
  const { children } = props;
  return <PreFooterColumn ref={ref}>{children}</PreFooterColumn>;
});

export const HeadingsSecondColumnItem = React.forwardRef<HTMLDivElement, FooterSubcomponentsProps>((props, ref) => {
  const { children } = props;
  return (
    <>
      <LinkedHeading ref={ref}>{children}</LinkedHeading>
      <Separator />
    </>
  );
});

export const SoMeCombosColumn = React.forwardRef<HTMLDivElement, FooterSubcomponentsProps>((props, ref) => {
  const { children } = props;
  return <PreFooterColumn ref={ref}>{children}</PreFooterColumn>;
});

export const SoMeCombo = React.forwardRef<HTMLDivElement, SoMeComboProps>((props, ref) => {
  const { soMeIconsVariant, href, children } = props;
  const [useCss] = useStyletron();
  return (
    <div ref={ref} className={useCss(socialMediaInfo)}>
      <span style={{ height: '40px', minWidth: '40px' }}>
        <SocialMediaIcons variant={soMeIconsVariant} />
      </span>
      <Link className={useCss({borderBottom: 'none'})} href={href}>
        <span className={useCss(preFooterSoMeIconsTextStyles)}>{children}</span>
      </Link>
    </div>
  );
});

export const FooterContainer = React.forwardRef<HTMLDivElement, FooterSubcomponentsProps>((props, ref) => {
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

export const FooterContainerItem = React.forwardRef<HTMLDivElement, FooterLinkableSubcomponentsProps>((props, ref) => {
  const { href, children } = props;
  const [useCss] = useStyletron();
  return (
    <div ref={ref} className={useCss(footerRow)}>
      <Link className={useCss({borderBottom: 'none'})} href={href}>
        <span className={useCss(footerTextStyles)}>{children}</span>
      </Link>
    </div>
  );
});
