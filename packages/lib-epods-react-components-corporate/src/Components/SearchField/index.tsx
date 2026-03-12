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

  const containerRef = React.useRef<HTMLDivElement>(null);

  const onSearchTrigger = (e: React.SyntheticEvent<HTMLButtonElement, Event>) => {
    if (onSearch && inputValue) {
      onSearch(inputValue, e);
    }
  };

  const inputChangeHandler = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
  };

  const keyPressHandler = (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.key === 'Enter') {
      onSearchTrigger(e as React.SyntheticEvent<HTMLButtonElement>);
    }
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement, Element>) => {
    setIsInputFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement, Element>) => {
    const relatedTarget = e.relatedTarget as Node;

    if (containerRef.current && relatedTarget && containerRef.current.contains(relatedTarget)) {
      return;
    }

    setIsInputFocused(false);
    onBlur?.(e);
  };

  return (
    <div
      ref={containerRef}
      className={`corporate-searchfield-component ${className} ${css(rootStyles(props, isInputFocused))}`}
      data-epo={`epo-searchfield-${meta.version}`}
      {...{ part: `epo-searchfield-${meta.version}` }}
    >
      <Input
        ref={ref}
        {...rest}
        type="text"
        disabled={disabled}
        value={inputValue}
        onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
          inputChangeHandler(e);
          onChange?.(e);
        }}
        onKeyPress={keyPressHandler}
        onFocus={handleFocus}
        onBlur={handleBlur}
        disableFocusRing
        __internal={{
          clearable: true,
          overrides: {
            Root: {
              style: () => {
                return { ...inputRootStyles() };
              },
            },
            ClearIcon: {
              component: ({ onClick }) => <IconButton icon="close" onClick={onClick} theme="minimal" size="tiny" />,
            },
          },
        }}
      />
      <IconButton
        icon={buttonIcon}
        size={size}
        theme={size === 'medium' ? 'tertiary' : 'primary'}
        disabled={disabled}
        onClick={(e: React.SyntheticEvent<HTMLButtonElement, Event>) => onSearchTrigger(e)}
        aria-label={buttonLabel}
        shape="last"
      />
    </div>
  );
});
