import React from 'react';

import { SelectOverrides } from 'baseui/select';
import { SelectProps, TranslationKeys } from './types';
import { dropdownStyles, getOptionContentStyling } from '../Dropdown/styles';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import meta from '../../meta-data.json';
import { focusRing } from '../../Themes/base/focusRing';
import { inheritBorderStyle, popoverBodyStyles } from './styles';
import { IconButton } from '../IconButton';
import { useStyletron } from 'styletron-react';
import { Tooltip } from '../Tooltip';

const SelectArrow = ({ children, $isOpen, disabled, positive }) => {
  const [css] = useStyletron();

  return (
    <div className="d-flex align-items-center">
      <MIcon
        icon={$isOpen ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
        color={disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)'}
      >
        {children}
      </MIcon>
      {positive && (
        <MIcon
          icon="check_circle"
          color="var(--epods--color-signal-success-icon)"
          className={`ml-xs ${css({ display: 'var(--epods--dropdown-input-positive-icon-display, none)' })}`}
        />
      )}
    </div>
  );
};

const ClearIcon = ({
  onClick,
  disableClearTooltip,
  t,
}: Pick<SelectProps, 'disableClearTooltip'> & {
  onClick: (a: React.SyntheticEvent<HTMLButtonElement, Event>) => void;
  t: TranslationKeys;
}) => (
  <Tooltip content={disableClearTooltip ? '' : t.clearIconTooltip} aria-label={t.clearIconTooltip} placement="left">
    <IconButton
      icon="close"
      theme="minimal"
      size="tiny"
      shape="circular"
      color="var(--epods--color-text-primary)"
      onClick={onClick}
    />
  </Tooltip>
);

export const overrides = (props: SelectProps & { t: TranslationKeys }): SelectOverrides => ({
  Dropdown: { style: { ...dropdownStyles, maxHeight: '256px' } },
  Popover: {
    props: {
      overrides: {
        Body: {
          style: () => popoverBodyStyles,
          props: {
            'data-epo': `epo-popover-${meta.version}`,
          },
        },
        Inner: inheritBorderStyle,
      },
    },
  },
  ControlContainer: {
    style: {
      ':focus-within': focusRing,
    },
  },
  DropdownContainer: inheritBorderStyle,
  OptionContent: {
    style: ({ $selected, $isHighlighted, $disabled }) =>
      getOptionContentStyling({ $disabled, $selected, $isHighlighted, size: props.size, type: 'simple' }),
    props: {
      'data-epo': 'epo-corporate-dropdown-option-content',
    },
  },
  SelectArrow: {
    component: ({ children, $isOpen }) => (
      <SelectArrow $isOpen={$isOpen} disabled={props.disabled} positive={props.positive}>
        {children}
      </SelectArrow>
    ),
  },
  ClearIcon: {
    component: ({ onClick }) => (
      <div className="mr-xs d-flex align-items-center">
        <ClearIcon onClick={onClick} disableClearTooltip={props.disableClearTooltip} t={props.t} />
      </div>
    ),
  },
});
