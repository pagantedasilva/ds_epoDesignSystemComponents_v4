import { useStyletron } from '@epo/epods-react-components/src/Themes';
import React, { useContext } from 'react';
import { CorporateHeaderFunctionalContext } from '../../contexts/Functional';
import { CorporateHeaderStandardProps } from '../../types';
import {
  leftFillerStyles,
  leftStyles,
  rightFillerStyles,
  rightStyles,
  rootStyles,
  rootWrapperStyles,
  scrolledLeftStyles,
} from './styles';

const CorporateHeaderRootBorderBottom: React.FC<CorporateHeaderStandardProps> = () => {
  const [css] = useStyletron();
  const functionalContext = useContext(CorporateHeaderFunctionalContext);

  if (!functionalContext) {
    throw new Error('CorporateHeaderRootBorderBottom must be inside CorporateHeader');
  }
  const { isScrolled } = functionalContext;

  return (
    <div className={css({ ...rootWrapperStyles })}>
      <div className={css({ ...leftFillerStyles })}></div>
      <div className={css({ ...rootStyles })}>
        <div className={css({ ...(isScrolled ? scrolledLeftStyles : leftStyles) })}></div>
        <div className={css({ ...rightStyles })}></div>
      </div>
      <div className={css({ ...rightFillerStyles })}></div>
    </div>
  );
};

export default CorporateHeaderRootBorderBottom;
