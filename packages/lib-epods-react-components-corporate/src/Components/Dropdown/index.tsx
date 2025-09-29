import React from 'react';

import { Dropdown as BaseDropdown } from '@epo/epods-react-components/lib/Components/Dropdown';

import { mergeOverrides } from 'baseui';
import { OnChangeParams } from 'baseui/select/types';
import { overrides as customOverrides } from './overrides';

import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { useStyletron } from '../../Themes';
import { optionTick } from './styles';
import { DropdownProps } from './types';

export const Dropdown = React.forwardRef((props: DropdownProps, ref) => {
  const { error, overrides, onChange, size, type: listType = 'simple', ...rest } = props;
  const [css]: any = useStyletron();

  const onChangeHandler = (params: OnChangeParams) => {
    onChange?.(params);
  };

  const renderLabel = (option: any, optionState: any) => {
    const morePaddingLeft = optionState.$selected
      ? '0px'
      : 'var(--epods--dropdown-popover-active-list-additional-padding)';

    switch (listType) {
      case 'simple':
        return option.separator && !option.id ? (
          <div
            tabIndex={-1}
            data-epo="epo-corporate-dropdown-option-separator"
            className={css({
              cursor: 'default',
              height: '0px',
              borderBottom: '1px solid var(--epods--dropdown-popover-border-color)',
            })}
          ></div>
        ) : (
          <div className="d-flex align-items-centern justify-content-between">
            <div className="d-flex align-items-center gap-s flex-grow-1">
              {option.startEnhancer && (
                <div>
                  <option.startEnhancer />
                </div>
              )}
              <div>{option.label}</div>
            </div>
            {option.endEnhancer && (
              <div className="flex-basis-0 ml-s">
                <option.endEnhancer />
              </div>
            )}
          </div>
        );
      case 'icon':
        return (
          <div className="d-flex align-items-center">
            {option.icon && <MIcon icon={option.icon} className={css(optionTick)} />}
            <span className={css({ paddingLeft: 'var(--epods--space-inset-xs)' })}>{option.label}</span>
          </div>
        );
      case 'selectable':
        return (
          <div className="d-flex align-items-center">
            {optionState.$selected && <MIcon icon="check" className={css(optionTick)} />}
            <div className={css({ paddingLeft: morePaddingLeft })}>{option.label}</div>
          </div>
        );
    }
  };

  return (
    <BaseDropdown
      {...rest}
      ref={ref}
      clearable={false}
      searchable={false}
      error={error}
      onChange={(params) => onChangeHandler(params)}
      overrides={
        overrides ? mergeOverrides(customOverrides({ ...props, size }), overrides) : customOverrides({ ...props, size })
      }
      getOptionLabel={({ option, optionState }) => {
        return (
          <div
            className={css({
              width: '100%',
              lineHeight: 'var(--epods--line-height-small)',
            })}
          >
            {renderLabel(option, optionState)}
          </div>
        );
      }}
    ></BaseDropdown>
  );
});
