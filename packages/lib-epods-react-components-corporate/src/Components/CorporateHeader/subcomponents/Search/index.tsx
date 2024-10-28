import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import React, { ForwardedRef, useState, useEffect, useRef, useImperativeHandle } from 'react';
import { Button } from '../../../Button';
import { CorporateHeaderSearchProps } from '../../types';
import { rootStyles, buttonStyles, activeStyles, inactiveStyles, inputStyles, inputWrapperStyles } from './style';
import { DropdownSelector, DropdownSelectorOption } from '../../../DropdownSelector';

type DropdownSelectorOptionObject = { label: string; id: string };

export const CorporateHeaderSearch = React.forwardRef(
  (props: CorporateHeaderSearchProps, ref: ForwardedRef<HTMLElement>) => {
    const { placeholder, onSearchEnter, searchButtonLabel, onInputChange, children, className = '', ...rest } = props;
    const [css] = useStyletron();
    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const [isActive, setIsActive] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [selectorValue, setSelectorValue] = useState<DropdownSelectorOptionObject[]>([]);

    const getSearchResult = () => {
      return {
        inputValue: inputValue,
        selectorValue: selectorValue?.[0],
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

    const handleSelectorChange = (value: DropdownSelectorOptionObject[]) => {
      setSelectorValue(value);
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

    const DropdownSelectorOptions = React.Children.map(children, (child) => {
      if (child.type === DropdownSelectorOption) {
        return child;
      }
      return null;
    });

    return (
      <div className={`${className} ${css({ ...rootStyles })}`} {...rest} ref={containerRef}>
        <div className={css({ ...buttonStyles })}>
          <Button theme="minimal" iconBefore="search" onClick={searchButtonFunction} aria-label={searchButtonLabel} />
        </div>

        <div className={css({ ...inputWrapperStyles, ...(isActive ? activeStyles : inactiveStyles) })}>
          {DropdownSelectorOptions && (
            <div className={css({ width: '50%' })}>
              <DropdownSelector
                variant="secondary"
                insetFocus
                value={selectorValue}
                onSelect={(value) => handleSelectorChange(value)}
              >
                {DropdownSelectorOptions}
              </DropdownSelector>
            </div>
          )}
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
  }
);
