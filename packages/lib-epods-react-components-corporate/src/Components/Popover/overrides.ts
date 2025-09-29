import { PopoverOverrides } from 'baseui/popover';
import { borderStyle } from './styles';
import { PopoverProps } from '@epo/epods-react-components/lib/Components/Popover';

export const overrides: PopoverOverrides = {
  Body: {
    style: borderStyle({}),
  },
  Inner: {
    style: {
      border: undefined,
      ':hover': {
        cursor: 'default',
      },
      ...borderStyle({}),
    },
  },
  Arrow: {
    style: ({ $placement }: { $placement: PopoverProps['placement'] }) => {
      const offsetMap = {
        left: 'right',
        top: 'bottom',
        bottom: 'top',
        right: 'left',
      };

      const placement = Object.keys(offsetMap).find((key) => $placement?.startsWith(key));

      return {
        ...borderStyle({ isArrow: true }),
        width: 'var(--epods--popover-arrowSize)',
        height: 'var(--epods--popover-arrowSize)',
        boxShadow: 'none',
        ...(placement && { [offsetMap[placement]]: 'calc(var(--epods--popover-arrowSize) / -2)' }),
      };
    },
  },
};
