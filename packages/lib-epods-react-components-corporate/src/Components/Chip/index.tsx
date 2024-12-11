import { Badge as BaseBadge } from '@epo/epods-react-components/lib/Components/Badge';
import React from 'react';
import { useStyletron } from '../../Themes';
import { ChipProps } from './types';

export const Chip = React.forwardRef((props: ChipProps, ref) => {
  const { children, theme = 'light', outline, className, ...rest } = props;

  const [css] = useStyletron();

  const _chipStyles = {
    light: {
      borderStyle: 'solid !important',
      borderColor: 'var(--epods--color-corporate-cool-grey-15) !important',
      borderWidth: outline ? '1px !important' : '0px !important',
      borderRadius: 'pill !important',
      backgroundColor: 'var(--epods--color-corporate-cool-grey-87) !important',
      color: 'var(--epods--color-corporate-cool-grey-15) !important',
      fontSize: 'regular !important',
      fontWeight: 'regular !important',
    } as any,
    dark: {
      borderStyle: 'solid !important',
      borderColor: 'var(--epods--color-corporate-neutral-white) !important',
      borderWidth: outline ? '1px !important' : '0px !important',
      borderRadius: 'pill !important',
      backgroundColor: 'var(--epods--color-corporate-cool-grey-29) !important',
      color: 'var(--epods--color-corporate-neutral-white) !important',
      fontSize: 'regular !important',
      fontWeight: 'regular !important',
    } as any,
  };

  return (
    <BaseBadge {...rest} ref={ref} className={`${className || ''} ${css(_chipStyles[theme])}`}>
      {children}
    </BaseBadge>
  );
});
