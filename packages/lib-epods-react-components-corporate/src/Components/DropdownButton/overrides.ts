import { DropdownProps } from '../Dropdown/types';
import { IStylesOverrides } from '@epo/epods-react-components/lib/Components/Floating-ui/types';
import { itemWrapperStyles, menuItemRootStyles, ulStyles } from './styles';
import { DropdownButtonProps } from './types';
import { version } from '../../meta-data.json';

export const floatingStylesOverrides = (
  size: DropdownProps['size'] = 'regular',
  stylesOverrides?: DropdownButtonProps['stylesOverrides']
): IStylesOverrides => ({
  itemWrapperStyles: ({ item }) => itemWrapperStyles(item),
  menuItemRootStyles: ({ item }) => menuItemRootStyles(size, item),
  ulStyles,
  ...stylesOverrides,
});

export const overrides = (customOverrides?: DropdownButtonProps['overrides']) => ({
  ulProps: {
    'data-epo': `epo-dropdown-${version}`,
  },
  ...customOverrides,
});
