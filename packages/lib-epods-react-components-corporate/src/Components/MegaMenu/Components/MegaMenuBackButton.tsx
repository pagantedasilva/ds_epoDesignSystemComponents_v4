import React from 'react';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import { backButtonStyling } from '../styles';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import type { MegaMenuBackButtonProps } from '../types';

const MegaMenuBackButton: React.FC<MegaMenuBackButtonProps> = ({ id, className = '', label, onClick }) => {
  const [css] = useStyletron();
  const backButtonStyle = css(backButtonStyling);

  return (
    <button key={id} data-id={id} className={`${backButtonStyle} rounded ${className}`} onClick={onClick}>
      <span className="d-flex gap-xxs" style={{ alignItems: 'center' }}>
        <MIcon icon="navigate_before" size="small" className="p-xxs" />
        {label}
      </span>
    </button>
  );
};

export default MegaMenuBackButton;
