import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import React, { useContext } from 'react';
import { CorporateHeaderFunctionalContext } from '../../../contexts/Functional';
import { CorporateHeaderMenuContext } from '../../../contexts/Menu';
import { CorporateHeaderStandardProps } from '../../../types';
import { closedRootStyles, openedRootStyles, rootStyles } from './styles';

export const CorporateHeaderMenuButtons: React.FC<CorporateHeaderStandardProps> = () => {
  const [css] = useStyletron();
  const menuContext = useContext(CorporateHeaderMenuContext);
  const functionalContext = useContext(CorporateHeaderFunctionalContext);

  if (!menuContext || !functionalContext) {
    throw new Error('CorporateHeaderMenu must be used within a CorporateHeader');
  }

  const { isOpened } = functionalContext;
  const { menuButtons } = menuContext;

  return (
    <div
      className={css({
        ...rootStyles,
        ...(isOpened ? openedRootStyles : closedRootStyles),
      })}
    >
      {menuButtons}
    </div>
  );
};
