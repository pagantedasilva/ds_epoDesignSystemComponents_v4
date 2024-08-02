import { MIcon } from '@epo/epods-react-components/src/Components/Icon';
import { useStyletron } from '@epo/epods-react-components/src/Themes';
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
};

export const OptionLabel: React.FC<OptionLabelProps> = ({ option, optionState }): ReactElement => {
  const [css] = useStyletron();

  return (
    <div className={css(labelWrapperStyles)}>
      <div className={css({ width: '24px', height: '24px' })}>
        {optionState.$selected && <MIcon icon="check" size="24px" color="var(--epods--color-corporate-red)" />}
      </div>
      <div className={css(labelStyles(optionState.$selected, option.isHighlighted))}>{option.label}</div>
    </div>
  );
};
