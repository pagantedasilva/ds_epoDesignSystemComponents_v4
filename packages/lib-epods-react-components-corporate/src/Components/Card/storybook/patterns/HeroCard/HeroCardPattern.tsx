import React from 'react';
import { useStyletron } from 'styletron-react';
import { Button } from '../../../../Button';
import { Card } from '../../../index';
import { HeroCardProps } from './types';

export const CorporateLGBreakpoint = '@media screen and (max-width: 991px)';
export const CorporateMDBReakpoint = '@media screen and (max-width: 767px)';

const overlayBase = {
  backgroundColor: 'var(--epods--color-corporate-neutral-white-transparent-80)',
  color: 'var(--epods--color-text-primary)',
} as const;

const heroCardContentStyles = {
  top: '80px',
  left: '100px',
  gap: '12px',
  maxWidth: '800px',
  [CorporateLGBreakpoint]: {
    top: '69px',
    left: '24px',
    right: '24px',
  },
  [CorporateMDBReakpoint]: {
    top: '16px',
    left: '16px',
    right: '16px',
  },
};

const HeroCardContent = ({ children, className, ...rest }: React.HTMLAttributes<HTMLDivElement>) => {
  const [css] = useStyletron();
  return (
    <div
      className={`position-absolute d-flex flex-column align-items-start ${css(heroCardContentStyles)} ${className ?? ''}`}
      {...rest}
    >
      {children}
    </div>
  );
};

export const HeroCardPattern = ({ imageSrc, imageAlt, headline, description, ctas }: HeroCardProps) => (
  <Card
    aria-label={headline}
    border="none"
    shadow={false}
    background="transparent"
    noPadding
    borderRounded
    className="position-relative w-100 overflow-hidden"
  >
    <img
      src={imageSrc}
      alt={imageAlt}
      loading="eager"
      className="d-block w-100"
      style={{ height: 324, objectFit: 'cover' }}
    />
    <HeroCardContent>
      <h2 className="display-h2 mb-0 py-xxs px-xs2 rounded" style={overlayBase}>
        {headline}
      </h2>
      <p className="display-p mb-s py-s2 px-m rounded mw-100" style={overlayBase}>
        {description}
      </p>
      <div className="d-flex flex-wrap gap-xs">
        {ctas.map((item) => (
          <Button
            key={`${item.label}-${item.link}`}
            $as="a"
            iconBefore="open_in_new"
            href={item.link}
            target={item.target ?? '_blank'}
            rel={item.target === '_self' ? undefined : 'noopener noreferrer'}
            theme={item.theme ?? 'primary'}
          >
            {item.label}
            <span className="sr-only">{` about ${headline}`}</span>
          </Button>
        ))}
      </div>
    </HeroCardContent>
  </Card>
);
