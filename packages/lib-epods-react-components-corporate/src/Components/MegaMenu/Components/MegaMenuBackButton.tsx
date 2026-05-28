import React, { forwardRef } from 'react';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import { backButtonStyling } from '../styles';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import type { MegaMenuBackButtonProps } from '../types';

const MegaMenuBackButton = forwardRef<HTMLButtonElement, MegaMenuBackButtonProps>(
  ({ id, className = '', label, onClick, tabIndex }, ref) => {
    const [css] = useStyletron();
    const backButtonStyle = css(backButtonStyling);

    return (
      <button
        tabIndex={tabIndex}
        key={id}
        data-id={id}
        className={`${backButtonStyle} rounded ${className}`}
        onClick={onClick}
        ref={ref}
      >
        <span className="d-flex gap-xxs align-items-center">
          <MIcon icon="navigate_before" size="small" className="p-xxs" />
          {label}
        </span>
      </button>
    );
  }
);

export default MegaMenuBackButton;
