import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import React, { ForwardedRef, useState, useEffect, useRef, useImperativeHandle } from 'react';
import { Button } from '../../../Button';
import { rootStyles, buttonStyles, activeStyles, inactiveStyles, inputStyles, inputWrapperStyles } from './style';

export type SearchButtonProps = {
  placeholder?: string;
  searchButtonLabel: string;
  onInputChange?: (query) => void;
  onSearchEnter?: (query) => void;
} & React.ComponentPropsWithRef<any>;

export const SearchButton = React.forwardRef((props: SearchButtonProps, ref: ForwardedRef<HTMLElement>) => {
  const { placeholder, onSearchEnter, searchButtonLabel, onInputChange, children, className = '', ...rest } = props;
  const [css] = useStyletron();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [isActive, setIsActive] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const getSearchResult = () => {
    return {
      inputValue: inputValue,
    };
  };

  const searchButtonFunction = () => {
    if (!isActive) {
      setIsActive(true);
    } else {
      onSearchEnter?.(getSearchResult());
    }
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
      setIsActive(false);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      const searchValue = getSearchResult();
      onSearchEnter?.(searchValue);
    }
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
    onInputChange?.(event.target.value);
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (isActive && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isActive]);

  useImperativeHandle(ref, () => containerRef.current as HTMLElement);

  return (
    <div className={`${className} ${css({ ...rootStyles })}`} {...rest} ref={containerRef}>
      <div className={css({ ...buttonStyles })}>
        <Button theme="minimal" iconBefore="search" onClick={searchButtonFunction} aria-label={searchButtonLabel} />
      </div>

      <div className={css({ ...inputWrapperStyles, ...(isActive ? activeStyles : inactiveStyles) })}>
        <input
          ref={inputRef}
          className={`${css({ ...inputStyles })}`}
          placeholder={placeholder}
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
        />
      </div>
    </div>
  );
});
