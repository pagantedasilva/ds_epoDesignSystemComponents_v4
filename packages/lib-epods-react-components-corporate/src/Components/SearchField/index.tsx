import React, { useState } from 'react';

import { SearchFieldProps } from './types';
import { iconVariant, iconColor, rootStyles, inputRootStyles, buttonRootStyles } from './styles';
import { Input } from '../Input';
import { Button } from '../Button';
import { useStyletron } from '@epo/epods-react-components/src/Themes';
import { MIcon } from '@epo/epods-react-components/src/Components/Icon';
import { CancelIconComponent } from '../../Utilities/Components/CancelComponent';

export const SearchField = React.forwardRef((props: SearchFieldProps & { onlyIcon?: boolean }, ref) => {
  const {
    className = '',
    size = 'medium',
    buttonIcon = 'search',
    buttonLabel = 'Search',
    disabled = false,
    onSearch,
    onClearClick,
    onChange,
    disableClearTooltip = false,
    clearTooltipContent,
    value,
    ...rest
  } = props;
  const [css] = useStyletron();

  const [inputValue, setInputValue] = useState(value ? `${value}` : '');

  const onSearchTrigger = (e) => {
    if (onSearch && inputValue) {
      onSearch(inputValue, e);
    }
  };

  const inputChangeHandler = (e) => {
    setInputValue(e.target.value);
  };

  const keyPressHandler = (e) => {
    if (e.key === 'Enter') {
      onSearchTrigger(e);
    }
  };

  return (
    <div className={`corporate-searchfield-component ${className} ${css({ ...rootStyles(props) })}`}>
      <Input
        ref={ref}
        clearable
        {...rest}
        type="text"
        disabled={disabled}
        value={inputValue}
        onChange={(e) => {
          inputChangeHandler(e);
          onChange?.(e);
        }}
        onKeyPress={keyPressHandler}
        disableFocusRing
        overrides={{
          Root: {
            style: (overrideArgs) => {
              return { ...inputRootStyles(props, overrideArgs) };
            },
          },
          ClearIcon: {
            component: ({ ...args }: any) => (
              <CancelIconComponent
                disableClearTooltip={disableClearTooltip}
                tooltipContent={clearTooltipContent || 'Clear'}
                placement={'auto'}
                {...args}
                onClick={(e) => {
                  args.onClick(e);
                  onClearClick?.();
                }}
              />
            ),
          },
        }}
      />
      <Button
        className="corporate-searchfield-button"
        aria-label={buttonLabel}
        onlyIcon
        iconAfter="search"
        disabled={disabled}
        onClick={(e) => onSearchTrigger(e)}
        overrides={{
          BaseButton: {
            style: (overrideArgs) => {
              return { ...buttonRootStyles(props, overrideArgs) };
            },
          },
          EndEnhancer: {
            component: () => <MIcon icon={buttonIcon} size={iconVariant(size)} color={iconColor(props)} />,
          },
        }}
      />
    </div>
  );
});
