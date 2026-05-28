import React, { ImgHTMLAttributes } from 'react';
import { StyleObject, useStyletron } from 'styletron-react';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { Button } from '../../../../Button';
import { Link } from '../../../../Link';
import { Card, CardProps } from '../../../index';
import { CoverAction, CoverButtonAction, CoverLayout, CoverLinkAction, CoverProps, CoverCTAsProps } from './types';

const DEFAULT_BUTTON_ICON = 'open_in_new' as const;
const LAYOUT_OVERLAY: CoverLayout = 'overlay';
const LAYOUT_STACKED: CoverLayout = 'stacked';

const isButtonAction = (action: CoverAction): action is CoverButtonAction => action.type === 'button';
const isLinkAction = (action: CoverAction): action is CoverLinkAction => action.type === 'link';

const getCtaActions = (actions?: CoverAction[]) =>
  actions?.filter(isButtonAction).filter((action) => action.text) ?? [];

const getLinkActions = (actions?: CoverAction[]) =>
  actions?.filter(isLinkAction).filter((action) => action.href && action.text) ?? [];

const MDBreakpoint = '@media screen and (min-width: 768px)';

const coverRootStyles: StyleObject = {
  maxWidth: '100%',
  [MDBreakpoint]: {
    maxWidth: '1376px',
  },
};

const coverImageStyles: StyleObject = {
  height: '324px',
  objectFit: 'cover',
};

const coverImageOverlayStyles: StyleObject = {
  display: 'none',
  pointerEvents: 'none',
  [MDBreakpoint]: {
    display: 'block',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'var(--epods--color-corporate-neutral-black-transparent-40)',
  },
};

const coverIconPositionStyles: StyleObject = {
  zIndex: 1,
  top: '24px',
  right: '24px',
  [MDBreakpoint]: {
    top: '40px',
    right: '40px',
  },
};

const coverContentOverlayStyles: StyleObject = {
  boxSizing: 'border-box',
  position: 'relative',
  [MDBreakpoint]: {
    position: 'absolute',
    top: '40px',
    left: '40px',
    zIndex: 2,
    width: 'auto',
    backgroundColor: 'transparent',
  },
};

const coverTextGroupMaxWidthStyles: StyleObject = {
  [MDBreakpoint]: {
    maxWidth: '500px',
  },
};

const coverOverlayTextStyles: StyleObject = {
  color: 'var(--epods--color-text-primary)',
  [MDBreakpoint]: {
    color: 'var(--epods--color-text-inverted)',
    textShadow: '2px 2px 12px rgba(0, 0, 0, 0.25)',
  },
};

const coverCardProps: Pick<CardProps, 'noPadding' | 'borderRounded' | 'border' | 'shadow' | 'background'> & {
  border: 'none';
  shadow: false;
  background: 'transparent';
} = {
  noPadding: true,
  borderRounded: true,
  border: 'none',
  shadow: false,
  background: 'transparent',
};

const Media = ({ children, className, ...rest }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`position-relative overflow-hidden ${className ?? ''}`} {...rest}>
    {children}
  </div>
);

const Image = ({ className, alt, loading = 'eager', ...rest }: ImgHTMLAttributes<HTMLImageElement>) => {
  const [css] = useStyletron();

  return (
    <img
      alt={alt}
      loading={loading}
      className={`d-block w-100 ${css(coverImageStyles)} ${className ?? ''}`}
      {...rest}
    />
  );
};

const ImageOverlay = () => {
  const [css] = useStyletron();

  return <div className={`position-absolute ${css(coverImageOverlayStyles)}`} aria-hidden="true" />;
};

const Icon = ({ icon }: { icon: string }) => {
  const [css] = useStyletron();

  return (
    <div className={`position-absolute ${css(coverIconPositionStyles)}`}>
      <MIcon icon={icon} color="var(--epods--color-text-inverted)" size="96px" />
    </div>
  );
};

const Content = ({ children, className, ...rest }: React.HTMLAttributes<HTMLDivElement>) => {
  const [css] = useStyletron();

  return (
    <div
      className={`d-flex flex-column align-items-start w-100 py-m2 px-m p-md-0 ${css(coverContentOverlayStyles)} ${className ?? ''}`}
      {...rest}
    >
      {children}
    </div>
  );
};

const TextGroup = ({ children, className, ...rest }: React.HTMLAttributes<HTMLDivElement>) => {
  const [css] = useStyletron();

  return (
    <div className={`d-flex flex-column gap-m w-100 ${css(coverTextGroupMaxWidthStyles)} ${className ?? ''}`} {...rest}>
      {children}
    </div>
  );
};

const Heading = ({ children, className, ...rest }: React.HTMLAttributes<HTMLHeadingElement>) => {
  const [css] = useStyletron();

  return (
    <h2 className={`display-h2 mb-0 ${css(coverOverlayTextStyles)} ${className ?? ''}`} {...rest}>
      {children}
    </h2>
  );
};

const Description = ({ children, className, ...rest }: React.HTMLAttributes<HTMLParagraphElement>) => {
  const [css] = useStyletron();

  return (
    <p className={`display-p mb-0 ${css(coverOverlayTextStyles)} ${className ?? ''}`} {...rest}>
      {children}
    </p>
  );
};

const Actions = ({
  children,
  variant,
  className,
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & { variant: CoverLayout }) => {
  const visibilityClass = variant === LAYOUT_OVERLAY ? 'd-none d-md-flex' : 'd-flex d-md-none';

  return (
    <div className={`${visibilityClass} flex-wrap gap-m mt-m2 mb-0 ${className ?? ''}`} {...rest}>
      {children}
    </div>
  );
};

const LinkContainer = ({ children, className, ...rest }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`position-relative mt-m ${className ?? ''}`} {...rest}>
    {children}
  </div>
);

const CoverCTAs = ({ actions, variant }: CoverCTAsProps) => {
  const ctaActions = getCtaActions(actions);

  if (!ctaActions.length) {
    return null;
  }

  const theme = variant === LAYOUT_OVERLAY ? 'inverted' : 'secondary';

  return (
    <Actions variant={variant}>
      {ctaActions.map((action, index) => (
        <Button
          key={`${action.text}-${index}`}
          theme={theme}
          iconBefore={action.icon ?? DEFAULT_BUTTON_ICON}
          onClick={action.onClick}
        >
          {action.text}
        </Button>
      ))}
    </Actions>
  );
};

const CoverLinks = ({ actions }: { actions?: CoverAction[] }) => {
  const linkActions = getLinkActions(actions);

  if (!linkActions.length) {
    return null;
  }

  return (
    <>
      {linkActions.map((action, index) => (
        <LinkContainer key={`${action.href}-${index}`}>
          <Link href={action.href}>{action.text}</Link>
        </LinkContainer>
      ))}
    </>
  );
};

export const CoverPattern = ({ backgroundImage, title, description, actions, icon }: CoverProps) => {
  const [css] = useStyletron();

  return (
    <Card
      {...coverCardProps}
      className={`position-relative w-100 overflow-hidden ${css(coverRootStyles)}`}
      aria-label={title}
    >
      <Media>
        <Image src={backgroundImage} alt={title ? `${title} background` : 'Cover background'} />
        <ImageOverlay />
        {icon ? <Icon icon={icon} /> : null}
      </Media>
      <Content>
        {title || description ? (
          <TextGroup>
            {title ? <Heading>{title}</Heading> : null}
            {description ? <Description>{description}</Description> : null}
          </TextGroup>
        ) : null}

        <CoverCTAs actions={actions} variant={LAYOUT_OVERLAY} />
        <CoverCTAs actions={actions} variant={LAYOUT_STACKED} />
        <CoverLinks actions={actions} />
      </Content>
    </Card>
  );
};
