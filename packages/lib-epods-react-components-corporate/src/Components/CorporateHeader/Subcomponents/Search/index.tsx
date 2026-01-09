import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import React, { ForwardedRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { CorporateHeaderSearchProps } from '../../types';
import { styles } from './style';
import { paddingSize } from '@epo/epods-react-components/lib/Utilities/utils/Theming';
import { DropdownSelector, DropdownSelectorOption } from '../../../DropdownSelector';
import { Button } from '../../../Button';
import { IconButton } from '../../../IconButton';
import { SelectOverrides } from 'baseui/select';

type DropdownSelectorOptionObject = { label: string; id: string };
type Variant = 'overlay' | 'inline';

interface Props extends CorporateHeaderSearchProps {
  /** 'overlay' - for search in header desktop
   *  'inline'  - for mobile
   */
  variant?: Variant;

  /** Controlled active state (for overlay mode) */
  isActive?: boolean;

  /** Called when active state changes */
  onActiveChange?: (active: boolean) => void;

  /** Overrides for the DropdownSelector component */
  dropdownSelectorOverrides?: SelectOverrides;
}

const CorporateHeaderSearch = React.forwardRef((props: Props, ref: ForwardedRef<HTMLElement>) => {
  const {
    placeholder,
    onSearchEnter,
    onInputChange,
    children,
    className = '',
    searchButtonLabel = 'Search',
    variant = 'inline',
    isActive: controlledIsActive,
    dropdownSelectorOverrides,
    onActiveChange,
    ...rest
  } = props;

  const [css] = useStyletron();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // === Controlled / uncontrolled logic ===
  const [uncontrolledIsActive, setUncontrolledIsActive] = useState(false);
  const isActive = controlledIsActive ?? uncontrolledIsActive;

  const setIsActive = (value: boolean) => {
    if (controlledIsActive === undefined) setUncontrolledIsActive(value);
    onActiveChange?.(value);
  };

  // === State ===
  const [inputValue, setInputValue] = useState('');
  const [selectorValue, setSelectorValue] = useState<DropdownSelectorOptionObject[]>([]);

  // ==== Helpers ====
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
    onInputChange?.(event.target.value);
  };

  const handleSelectorChange = (value: DropdownSelectorOptionObject[]) => {
    setSelectorValue(value);
  };

  const handleSearch = () => onSearchEnter?.({ inputValue, selectorValue: selectorValue?.[0] });

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') handleSearch();
  };

  // ==== Overlay logic ====
  useEffect(() => {
    if (variant === 'overlay' && isActive) {
      inputRef.current?.focus();
    }
  }, [isActive, variant]);

  useImperativeHandle(ref, () => containerRef.current as HTMLElement);

  // ==== Dropdown options ====
  const DropdownSelectorOptions = React.Children.map(children, (child) => {
    if (child.type === DropdownSelectorOption) {
      return child;
    }
    return null;
  });

  // ==== Styles ====
  const s = variant === 'overlay' ? styles.overlay : styles.inline;

  const renderSelector = () =>
    DropdownSelectorOptions.length > 0 && (
      <div className={css({ width: variant === 'overlay' ? '50%' : '160px' })}>
        <DropdownSelector
          isCommon
          variant="secondary"
          overrides={dropdownSelectorOverrides}
          insetFocus
          value={selectorValue}
          onSelect={(value) => handleSelectorChange(value)}
          customContainerStyles={{
            borderBottomLeftRadius: '4px',
            borderTopLeftRadius: '4px',
            borderTopRightRadius: '0px',
            borderBottomRightRadius: '0px',
            ...paddingSize('6px', 'var(--epods--space-inset-s)', '6px', 'var(--epods--space-inset-s)'),
          }}
        >
          {DropdownSelectorOptions}
        </DropdownSelector>
      </div>
    );

  const renderInput = () => (
    <input
      ref={inputRef}
      className={css(s.inputStyles)}
      placeholder={placeholder}
      value={inputValue}
      onChange={handleInputChange}
      onKeyDown={handleKeyDown}
    />
  );

  return (
    <div className={`${className} ${css(s.rootStyles)}`} {...rest} ref={containerRef}>
      {variant === 'overlay' ? (
        <>
          <div className={css(s.buttonStyles!)}>
            <Button
              theme="minimal"
              iconBefore="search"
              onClick={() => (isActive ? handleSearch() : setIsActive(true))}
              aria-label={searchButtonLabel}
              className={css(s.searchButtonStyling!)}
            />
          </div>

          <div
            className={css({
              ...s.inputWrapperStyles,
              ...(isActive ? s.activeStyles! : s.inactiveStyles!),
            })}
          >
            {renderSelector()}
            {renderInput()}
          </div>
        </>
      ) : (
        <div className={css(s.inputWrapperStyles)}>
          {renderSelector()}
          {renderInput()}
          <span className={css({ margin: '6px' })}>
            <IconButton
              onClick={handleSearch}
              icon="search"
              size="small"
              theme="minimal"
              aria-label={searchButtonLabel}
            />
          </span>
        </div>
      )}
    </div>
  );
});

export default CorporateHeaderSearch;
