import React from 'react';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { ahrefStyling, typeButtonStyling } from '../styles';
import { TMegaMenuItemProps } from '../types';

type MegaMenuItemLabelProps = Pick<
  TMegaMenuItemProps,
  'label' | 'hasSubItems' | 'link' | 'onClick' | 'onKeyDown' | 'tabIndex'
>;

const MegaMenuItemLabel = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, MegaMenuItemLabelProps>(
  ({ label, hasSubItems = false, link, onClick, onKeyDown, tabIndex }, ref) => {
    const [css] = useStyletron();

    if (!hasSubItems && link) {
      return (
        // @ts-expect-error: ref can be HTMLAnchorElement or HTMLButtonElement
        <a ref={ref} href={link} title={label} aria-label={label} tabIndex={tabIndex} className={css(ahrefStyling)}>
          {label}
        </a>
      );
    }

    return (
      <button
        // @ts-expect-error: ref can be HTMLAnchorElement or HTMLButtonElement
        ref={ref}
        type="button"
        onClick={onClick}
        onKeyDown={onKeyDown}
        tabIndex={tabIndex}
        className={css(typeButtonStyling)}
      >
        <span className="d-flex justify-content-between">
          {label}
          {hasSubItems && <MIcon icon="navigate_next" size="small" className="p-xxs" />}
        </span>
      </button>
    );
  }
);

export default MegaMenuItemLabel;
