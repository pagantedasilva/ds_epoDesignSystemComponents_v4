import React from 'react';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { ahrefStyling, typeButtonStyling } from '../styles';
import { TMegaMenuItemProps } from '../types';

type MegaMenuItemLabelProps = Pick<TMegaMenuItemProps, 'label' | 'hasSubItems' | 'link' | 'onClick'>;

const MegaMenuItemLabel: React.FC<MegaMenuItemLabelProps> = ({ label, hasSubItems = false, link, onClick }) => {
  const [css] = useStyletron();

  if (!hasSubItems && link) {
    return (
      <a href={link} title={label} aria-label={label} className={css(ahrefStyling)}>
        {label}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={css(typeButtonStyling)}>
      <span className="d-flex justify-content-between">
        {label}
        {hasSubItems && <MIcon icon="navigate_next" size="small" className="p-xxs" />}
      </span>
    </button>
  );
};

export default MegaMenuItemLabel;
