import { Button } from '../Button';
import { Link } from '../Link';
import React from 'react';
import { SocialMediaIcons } from '../SocialMediaIcons';
import { useStyletron } from '../../Themes';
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
  const [css] = useStyletron();
  return (
    <div ref={ref} className={css(preFooterContainerWrapper)}>
      <div className={css(preFooterContainer)}>{children}</div>
    </div>
  );
});

export const PreFooterColumn = React.forwardRef<HTMLDivElement, FooterSubcomponentsProps>((props, ref) => {
  const { children } = props;
  const [css] = useStyletron();
  return (
    <div ref={ref} className={css(preFooterColumn)}>
      {children}
    </div>
  );
});

export const ExpandableColumn = React.forwardRef<
  HTMLDivElement,
  FooterSubcomponentsProps & { heading: React.ReactNode }
>((props, ref) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [css] = useStyletron();
  const { heading, children } = props;
  return (
    <PreFooterColumn ref={ref}>
      <button
        className={`d-flex align-items-center justify-content-between w-100 ${css({ all: 'unset', cursor: 'pointer !important' })}`}
        onClick={() => {
          setIsOpen(!isOpen);
        }}
      >
        <ExpandableHeading>{heading}</ExpandableHeading>
        <Button
          onlyIcon
          theme="secondary"
          shape="circular"
          iconBefore={isOpen ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
          className={css(expandableButtonStyle)}
        />
      </button>
      <div className={css(preFooterExpandableSection(isOpen))}>{children}</div>
      <Separator />
    </PreFooterColumn>
  );
});

export const ExpandableHeading = (props) => {
  const { children } = props;
  const [css] = useStyletron();
  return <div className={css(preFooterExpandableHeadingsStyles)}>{children}</div>;
};

export const ExpandableColumnItem = React.forwardRef<HTMLDivElement, FooterLinkableSubcomponentsProps>((props, ref) => {
  const { href, children, ...rest } = props;
  const [css] = useStyletron();
  return (
    <span ref={ref} {...rest} className={css(expandableColumnItemStyles)}>
      <Link href={href} className={css(expandableColumnItemStyles)}>
        {children}
      </Link>
    </span>
  );
});

export const LinkedHeading = (props, ref): FooterLinkableSubcomponentsProps => {
  const { href, children } = props;
  const [css] = useStyletron();
  return (
    <div className={css(preFooterLinkedHeadingsStyles)}>
      <Link style={{ color: 'var(--epods--color-text-inverted)', fontWeight: '600' }} href={href}>
        {children}
      </Link>
    </div>
  );
};

export const Separator = () => {
  const [css] = useStyletron();
  return <hr className={css(hrStyle)} />;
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
  const [css] = useStyletron();
  return (
    <div ref={ref} className={css(socialMediaInfo)}>
      <span style={{ height: '40px', minWidth: '40px' }}>
        <SocialMediaIcons variant={soMeIconsVariant} />
      </span>
      <Link className={css({ borderBottom: 'none' })} href={href}>
        <span className={css(preFooterSoMeIconsTextStyles)}>{children}</span>
      </Link>
    </div>
  );
});

export const FooterContainer = React.forwardRef<HTMLDivElement, FooterSubcomponentsProps>((props, ref) => {
  const { children, ...rest } = props;
  const [css] = useStyletron();
  return (
    <div className={css(footerContainer)} {...rest}>
      <div ref={ref} className={css(footerContent)}>
        {children}
      </div>
    </div>
  );
});

export const FooterContainerItem = React.forwardRef<HTMLDivElement, FooterLinkableSubcomponentsProps>((props, ref) => {
  const { href, children } = props;
  const [css] = useStyletron();
  return (
    <div ref={ref} className={css(footerRow)}>
      <Link className={css({ ':hover::after': { content: 'none' } })} href={href}>
        <span className={css(footerTextStyles)}>{children}</span>
      </Link>
    </div>
  );
});
