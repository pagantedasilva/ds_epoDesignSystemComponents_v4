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
  commonHeadingStyles,
  expandableColumnItemStyles,
  socialMediaInfo,
  preFooterColumnAlignment,
  preFooterSoMeColumnItemStyles,
  socialMediaIconSize,
  soMeCombosColumnLayoutStyles,
} from './styles';
import { FooterSubcomponentsProps, SoMeComboProps, FooterLinkableSubcomponentsProps } from './types';
import { IconButton } from '../IconButton';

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
      <div className={css(preFooterColumnAlignment)}>
        <ExpandableHeading href={heading.url}>{heading.text}</ExpandableHeading>
        <IconButton
          aria-label={isOpen ? 'Collapse section' : 'Expand section'}
          theme="secondary"
          shape="circular"
          icon={isOpen ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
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
});

export const ExpandableHeading = React.forwardRef<HTMLDivElement, FooterLinkableSubcomponentsProps>((props, ref) => {
  const { href, children } = props;
  const [css] = useStyletron();
  return (
    <div ref={ref} className={css(preFooterExpandableHeadingsStyles)}>
      <Link className={css(commonHeadingStyles)} href={href}>
        {children}
      </Link>
    </div>
  );
});

export const ExpandableColumnItem = React.forwardRef<HTMLDivElement, FooterLinkableSubcomponentsProps>((props, ref) => {
  const { link, children, ...rest } = props;
  const [css] = useStyletron();
  return (
    <span ref={ref} {...rest} className={css(expandableColumnItemStyles)}>
      <Link href={link} className={css(expandableColumnItemStyles)}>
        {children}
      </Link>
    </span>
  );
});

export const LinkedHeading = (props): FooterLinkableSubcomponentsProps => {
  const { link, children } = props;
  const [css] = useStyletron();
  return (
    <div className={css(preFooterLinkedHeadingsStyles)}>
      <Link className={css(commonHeadingStyles)} href={link}>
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
  const { link, children } = props;
  return (
    <>
      <LinkedHeading link={link} ref={ref}>
        {children}
      </LinkedHeading>
      <Separator />
    </>
  );
});

export const SoMeCombosColumn = React.forwardRef<HTMLDivElement, FooterSubcomponentsProps>((props, ref) => {
  const { children } = props;
  const [css] = useStyletron();
  return (
    <div ref={ref} className={css(soMeCombosColumnLayoutStyles)}>
      {children}
    </div>
  );
});

export const SoMeCombo = React.forwardRef<HTMLDivElement, SoMeComboProps>((props, ref) => {
  const { soMeIconsVariant, profiles } = props;
  const [css] = useStyletron();
  return (
    <div ref={ref} className={css(socialMediaInfo)}>
      <span className={css(socialMediaIconSize)}>
        <SocialMediaIcons variant={soMeIconsVariant} />
      </span>
      <div className={css(preFooterSoMeColumnItemStyles)}>
        {profiles.map((profile, index) => (
          <React.Fragment key={profile.name}>
            <Link className={css(preFooterSoMeIconsTextStyles)} href={profile.url}>
              {profile.name}
            </Link>
            {index < profiles.length - 1 && (
              <span className={css({ ...preFooterSoMeIconsTextStyles, ':hover': { color: 'inherit' } })}>
                {`  |  `}
              </span>
            )}
          </React.Fragment>
        ))}
      </div>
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
  const { link, children } = props;
  const [css] = useStyletron();
  return (
    <div ref={ref} className={css(footerRow)}>
      <Link className={css({ ...footerTextStyles, ':hover::after': { content: 'none' } })} href={link}>
        {children}
      </Link>
    </div>
  );
});
