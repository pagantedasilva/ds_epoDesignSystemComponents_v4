import React from 'react';
import { FloatingDropdownMenu } from '@epo/epods-react-components/lib/Components/Floating-ui';
import { overrides as baseOverrides, floatingStylesOverrides } from './overrides';
import { TOnClick } from '@epo/epods-react-components/lib/Components/Floating-ui/types';
import { DropdownButtonProps } from './types';

export type { IMenuItem, IMenuItemBase } from '@epo/epods-react-components/lib/Components/Floating-ui/types';

export const DropdownButton = React.forwardRef((props: DropdownButtonProps, ref: React.Ref<HTMLButtonElement>) => {
  const { overrides, size, stylesOverrides, onClick, buttonComponent, ...rest } = props;

  const [closeSignal, setCloseSignal] = React.useState(false);

  const handleItemClick = (args: TOnClick) => {
    onClick(args);

    setCloseSignal(true);
  };

  React.useEffect(() => {
    if (closeSignal) {
      setCloseSignal(false);
    }
  }, [closeSignal]);

  return (
    <FloatingDropdownMenu
      overrides={baseOverrides(overrides)}
      stylesOverrides={floatingStylesOverrides(size, stylesOverrides)}
      {...rest}
      wrapperRef={ref}
      onClick={(args) => handleItemClick(args)}
      callToClose={closeSignal}
      buttonComponent={buttonComponent}
    />
  );
});
