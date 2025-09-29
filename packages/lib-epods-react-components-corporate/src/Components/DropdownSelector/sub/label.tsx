import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import { Option } from 'baseui/select/types';
import React, { ReactElement } from 'react';
import { labelStyles, labelWrapperStyles } from '../styles';

type OptionLabelProps = {
  option: Option;
  optionState: {
    $selected?: boolean;
    $disabled?: boolean;
    $isHighlighted?: boolean;
  };
  isCommon: boolean;
};

export const OptionLabel: React.FC<OptionLabelProps> = ({ option, optionState, isCommon }): ReactElement => {
  const [css] = useStyletron();
  const iconSize = 'var(--epods--icon-small)';

  return (
    <div className={css(labelWrapperStyles(optionState.$selected || false, isCommon))}>
      <div className={css({ width: '24px', height: '24px' })}>
        {optionState.$selected && <MIcon icon="check" size={iconSize} />}
      </div>
      <div className={css(labelStyles(optionState.$selected, option.isHighlighted))}>{option.label}</div>
    </div>
  );
};
