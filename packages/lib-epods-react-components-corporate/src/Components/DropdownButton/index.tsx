import React from 'react';
import { DropdownButton as BaseDropdownButton } from '@epo/epods-react-components/lib/Components/Dropdown-button';
import { DropdownButtonProps } from './types';

export const DropdownButton = React.forwardRef((props: DropdownButtonProps, ref: any) => {
  // const { overrides, children, disableFocusRing, error, positive, ...rest } = props;
  const { items } = props;

  return (
    <BaseDropdownButton
      /* {...args} */
      popoverListOverrides={{ List: { props: { 'data-testid': 'test id list' } } }}
      // showArrow={showArrow}
      // icon={icon}
      // size={size}
      // isLoading={isLoading}
      // popoverPlacement={popoverPlacement}
      // ignoreBoundary={ignoreBoundary}
      // disabled={disabled}
      // isPopoverOpen={isPopoverOpen}
      // closeOnScroll={closeOnScroll}
      // theme={theme}
      // multiselect={multiselect}
      // styleListContainer={styleListContainer}
      // onItemSelect={(item: any) => (multiselect ? handleSelect(item) : console.log('selected item', item))}
      items={items}
    // popoverOverrides={args.popoverOverrides}
    // popoverMountNode={myRef.current || undefined}
    />
  );
});
