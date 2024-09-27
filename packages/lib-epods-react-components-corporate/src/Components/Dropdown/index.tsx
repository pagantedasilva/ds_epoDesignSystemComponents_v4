import React, { useState } from 'react';

import { Dropdown as BaseDropdown } from '@epo/epods-react-components/src/Components/Dropdown';
import { overrides as customOverrides } from './overrides';
import { mergeOverrides } from 'baseui';

import { useStyletron } from '../../Themes';
import { DropdownProps } from './types';
import { OnChangeParams } from '@epo/epods-react-components/lib/Components/Dropdown/types';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { optionTick } from './styles';
import { Checkbox, Radio } from '@epo/epods-react-components';

export const Dropdown = React.forwardRef((props: DropdownProps, ref) => {
  const { error, overrides, onChange, size, listType = 'simple', ...rest } = props;
  const [css]: any = useStyletron();

  const onChangeHandler = (params: OnChangeParams) => {
    console.log(params);
    onChange?.(params);
  };

  return (
    <BaseDropdown
      {...rest}
      ref={ref}
      clearable={false}
      searchable={false}
      error={error}
      onChange={(params) => onChangeHandler(params)}
      overrides={overrides ? mergeOverrides(customOverrides(props), overrides as any) : customOverrides(props)}
      getOptionLabel={(params) => {
        const { option, optionState } = params;
        // const morePaddingLeft = optionState.$selected ? '0px' : '30px';
        const morePaddingLeft = optionState.$selected
          ? '0px'
          : 'var(--epods--dropdown-popover-active-list-additional-padding)';

        return (
          <div className="w-100">
            {listType === 'active' && (
              <div className="d-flex align-items-center">
                {optionState.$selected && <MIcon icon="check" className={css(optionTick)} />}
                <div className={css({ paddingLeft: morePaddingLeft })}>{option.label}</div>
              </div>
            )}
            {listType === 'simple' &&
              (option.separator && !option.id ? (
                <div
                  tabIndex={-1}
                  className={css({
                    cursor: 'default',
                    height: '0px',
                    borderBottom: '1px solid rgba(217, 221, 227, 1)',
                    marginTop: 'var(--epods--dropdown-popover-option-separation)',
                    marginBottom: 'var(--epods--dropdown-popover-option-separation)',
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
              ))}
            {listType === 'icons' && (
              <div className="d-flex align-items-center">
                {option.icon && <MIcon icon={option.icon} className={css(optionTick)} />}
                <span className={css({ paddingLeft: 'var(--epods--space-inset-xs)' })}>{option.label}</span>
              </div>
            )}
          </div>
        );
      }}
    ></BaseDropdown>
  );
});
