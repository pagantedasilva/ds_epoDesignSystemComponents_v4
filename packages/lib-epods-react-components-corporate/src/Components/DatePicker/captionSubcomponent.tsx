import React from 'react';
import { useStyletron } from '@epo/epods-react-components';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { warningMessageStyle, warningMessageTextStyle } from './styles';


export const CaptionSubcomponent = (error, warningMessage) => {

  const [useCss] = useStyletron();

    if (error) {
      return (
        <div className={useCss(warningMessageStyle)}>
          <MIcon icon="warning" size="var(--epods--font-size-c6)" color="var(--epods--color-corporate-error-text)" />
          <div className={useCss(warningMessageTextStyle)}>{warningMessage}</div>
        </div>
      );
    }
  };