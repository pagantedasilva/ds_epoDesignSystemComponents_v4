import { TDropdownMenuProps } from '@epo/epods-react-components/lib/Components/Floating-ui/types';
import { DropdownProps } from '../Dropdown/types';

export interface DropdownButtonProps
  extends Omit<TDropdownMenuProps, 'wrapperRef'>,
    Partial<Pick<DropdownProps, 'size'>> {}
