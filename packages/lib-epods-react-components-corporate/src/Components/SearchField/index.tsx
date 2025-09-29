import React, { useState } from 'react';

import { SearchFieldProps } from './types';
import { rootStyles, inputRootStyles } from './styles';
import { Input } from '../Input';
import { IconButton } from '../IconButton';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import meta from '../../meta-data.json';

export const SearchField = React.forwardRef((props: SearchFieldProps & { onlyIcon?: boolean }, ref) => {
  const {
    className = '',
    size = 'medium',
    buttonIcon = 'search',
    buttonLabel = 'Search',
    disabled = false,
    onSearch,
    onChange,
    onBlur,
    onFocus,
    value,
    ...rest
  } = props;
  const [css] = useStyletron();

  const [inputValue, setInputValue] = useState(value ? `${value}` : '');
  const [isInputFocused, setIsInputFocused] = useState(false);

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

  const handleFocus = (e) => {
    setIsInputFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e) => {
    setIsInputFocused(false);
    onBlur?.(e);
  };

  return (
    <div
      className={`corporate-searchfield-component ${className} ${css({ ...rootStyles(props, isInputFocused) })}`}
      data-epo={`epo-searchfield-${meta.version}`}
      {...{ part: `epo-searchfield-${meta.version}` }}
    >
      <Input
        ref={ref}
        {...rest}
        type="text"
        disabled={disabled}
        value={inputValue}
        onChange={(e) => {
          inputChangeHandler(e);
          onChange?.(e);
        }}
        onKeyPress={keyPressHandler}
        onFocus={handleFocus}
        onBlur={handleBlur}
        disableFocusRing
        __internal={{
          overrides: {
            Root: {
              style: () => {
                return { ...inputRootStyles() };
              },
            },
          },
        }}
      />
      <IconButton
        icon={buttonIcon}
        size={size}
        theme={size === 'medium' ? 'tertiary' : 'primary'}
        disabled={disabled}
        onClick={(e) => onSearchTrigger(e)}
        aria-label={buttonLabel}
        shape="last"
      />
    </div>
  );
});
