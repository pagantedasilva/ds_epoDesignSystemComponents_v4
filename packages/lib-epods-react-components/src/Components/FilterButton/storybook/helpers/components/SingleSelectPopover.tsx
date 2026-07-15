import React from 'react';
import { StatefulPopover } from '../../../../Popover';
import { Input } from '../../../../Input';
import { Button, ButtonProps } from '../../../../Button';
import { FILTER_BUTTON_LABEL, getChevron } from '../functions/utils';
import { popoverOverrides } from '../styles/overrides';

/**
 * Popover content for simple filter button patterns.
 * Allows a single selection only.
 */
const PopoverContent = ({
  inputValue,
  setInputValue,
  size,
  closePopover,
}: {
  inputValue: string;
  setInputValue: React.Dispatch<React.SetStateAction<string>>;
  size?: ButtonProps['size'];
  closePopover: () => void;
}) => {
  const [value, setValue] = React.useState(inputValue ?? '');

  return (
    <div className="w-100 d-flex flex-column">
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        clearable
        size="compact"
        overrides={{ InputContainer: { style: { width: '200px' } } }}
      />
      <hr className="w-100" />
      <div className="d-flex justify-content-end gap-s">
        <Button theme="secondary" onClick={() => closePopover()} size={size}>
          Cancel
        </Button>
        <Button onClick={() => setInputValue(value ?? '')} size={size}>
          Apply
        </Button>
      </div>
    </div>
  );
};

/**
 * Helper `Popover` for the single-selection pattern story.
 */
export const SingleSelectPopover = ({
  inputValue,
  setInputValue,
  ...rest
}: {
  inputValue: string;
  setInputValue: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const [isPopoverOpened, setIsPopoverOpened] = React.useState(false);

  const renderContent = ({ close }: { close: () => void }) => (
    <PopoverContent setInputValue={setInputValue} inputValue={inputValue} closePopover={close} size="mini" />
  );

  return (
    <StatefulPopover
      autoFocus
      stateReducer={(_, nextState) => {
        setIsPopoverOpened(nextState?.isOpen);

        return nextState;
      }}
      showArrow={false}
      placement="bottomLeft"
      overrides={popoverOverrides.zeroMargin}
      inverted
      content={renderContent}
    >
      <Button {...rest} theme="secondary" iconAfter={getChevron(isPopoverOpened)} isSelected={isPopoverOpened}>
        {FILTER_BUTTON_LABEL}
        {inputValue ? `: ${inputValue}` : ''}
      </Button>
    </StatefulPopover>
  );
};
