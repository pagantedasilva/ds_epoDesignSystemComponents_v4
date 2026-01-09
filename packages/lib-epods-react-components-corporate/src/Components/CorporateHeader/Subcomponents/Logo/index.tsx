import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import React, { ForwardedRef, useContext, MouseEventHandler, ReactNode } from 'react';
import { CorporateHeaderFunctionalContext } from '../../Contexts/Functional';
import { CorporateHeaderMDBreakpoint, CorporateHeaderMDBreakpointMedia } from '../../styles';
import { CorporateHeaderLogoProps } from '../../types';
import { EpoLogo } from './assets/EpoLogo';
import { EpoLogoText } from './assets/EpoLogoText';
import { rootStyles, titleStyles } from './styles';
import { focusRing } from '../../../../Themes/base/focusRing';

const WrapWithButton: React.FC<{ onClick?: MouseEventHandler; label: string; children: ReactNode }> = ({
  onClick,
  label,
  children,
}) => {
  const [css] = useStyletron();

  if (onClick) {
    return (
      <button
        className={css({ cursor: 'pointer !important', all: 'unset', ':focus': { ...focusRing } })}
        aria-label={label}
        onClick={onClick}
      >
        {children}
      </button>
    );
  }
  return <>{children}</>;
};

const CorporateHeaderLogoSection = React.forwardRef(
  (props: CorporateHeaderLogoProps, ref: ForwardedRef<HTMLElement>) => {
    const { children, title, logoLabel, onClick, onTitleClick, className = '', overrides, ...rest } = props;
    const [css] = useStyletron();
    const context = useContext(CorporateHeaderFunctionalContext);

    if (!context) {
      throw new Error('CorporateHeaderLogoSection must be used within a CorporateHeader');
    }

    const { isOpened, isScrolled } = context;

    const leftLogoSize = () => {
      if (isScrolled && !isOpened) {
        return {
          transition: 'var(--epods-corporateheader-transition-time)',
          width: '52px',
          height: '52px',
          [CorporateHeaderMDBreakpointMedia.min(CorporateHeaderMDBreakpoint)]: {
            width: '74px',
            height: '74px',
          },
        };
      } else {
        return {
          transition: 'var(--epods-corporateheader-transition-time)',
          width: '74px',
          height: '74px',
        };
      }
    };

    const rightLogoSize = () => {
      if (isScrolled && !isOpened) {
        return {
          width: '0',
          height: '0',
          transition: 'var(--epods-corporateheader-transition-time)',
          [CorporateHeaderMDBreakpointMedia.min(CorporateHeaderMDBreakpoint)]: {
            display: 'block',
            width: '74px',
            height: '74px',
          },
        };
      } else {
        return {
          transition: 'var(--epods-corporateheader-transition-time)',
          width: '74px',
          height: '74px',
        };
      }
    };

    return (
      <div
        className={`${className} ${css({
          ...rootStyles,
          ...overrides?.style,
        })}`}
        {...rest}
        ref={ref}
      >
        <WrapWithButton onClick={onClick} label={logoLabel}>
          <div className={css({ display: 'flex' })}>
            <EpoLogo className={css({ ...leftLogoSize() })} />
            <EpoLogoText className={css({ ...rightLogoSize() })} />
          </div>
        </WrapWithButton>
        {title && (
          <WrapWithButton onClick={onTitleClick} label={logoLabel}>
            <div className={css({ ...titleStyles })}>{title}</div>
          </WrapWithButton>
        )}
      </div>
    );
  }
);

export default CorporateHeaderLogoSection;
