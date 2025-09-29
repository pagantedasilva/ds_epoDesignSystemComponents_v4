import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { Tooltip as CorporateTooltip } from '../../Tooltip';
import { useStyletron } from '../../../Themes';
import { iconStyles, buttonStyles } from '../styles';

import React from 'react';

export const Tooltip = (props) => {
  const { disabled = false, children } = props;

  const [css] = useStyletron();

  return (
    <CorporateTooltip content={children}>
      <button className={css(buttonStyles)} disabled={disabled}>
        {/* TODO: replace icon for "help" question mark not "help-circle" when in  it will be presented in Iconography and remove className on next line */}
        <MIcon
          className={css(iconStyles(disabled))}
          icon="help"
          size="var(--epods--icon-x-small)"
          color={disabled ? 'var(--epods--color-corporate-cool-grey-97)' : 'var(--epods--color-corporate-cool-grey-87)'}
        />
      </button>
    </CorporateTooltip>
  );
};
