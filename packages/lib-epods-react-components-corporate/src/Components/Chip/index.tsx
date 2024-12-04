import { Badge as BaseBadge } from '@epo/epods-react-components/lib/Components/Badge';
import React from 'react';
// import { useStyletron } from '../../Themes';

export type ChipProps = {
  children?: React.ReactNode;
  theme?: 'light' | 'dark';
  outline?: boolean;
} & React.ComponentPropsWithRef<'span'>;

// const ChipStyles = (outline) => ({
//   light: {
//     borderStyle: 'solid',
//     borderColor: 'var(--epods--color-corporate-cool-grey-15)',
//     borderWidth: outline ? '1px' : '0px',
//     borderRadius: 'pill',
//     backgroundColor: 'var(--epods--color-corporate-cool-grey-87)',
//     textColor: 'var(--epods--color-corporate-cool-grey-15)',
//     fontSize: 'regular',
//     fontWeight: 'regular',
//   } as any,
//   dark: {
//     borderStyle: 'solid',
//     borderColor: 'var(--epods--color-corporate-neutral-white)',
//     borderWidth: outline ? '1px' : '0px',
//     borderRadius: 'pill',
//     backgroundColor: 'var(--epods--color-corporate-cool-grey-29)',
//     textColor: 'var(--epods--color-corporate-neutral-white)',
//     fontSize: 'regular',
//     fontWeight: 'regular',
//   } as any,
// });

export const Chip = React.forwardRef((props: ChipProps, ref) => {
  const { children, theme = 'light', outline, className, ...rest } = props;

  //Provisionally commented until Chip component is worked out by UI
  // const [css] = useStyletron();
  // const _chipStyles = ChipStyles(outline);

  return (
    // <BaseBadge {...rest} ref={ref} className={`${className || ''} ${css(_chipStyles[theme])}`}>
    <BaseBadge {...rest} ref={ref} className={`${className || ''}`}>
      {children}
    </BaseBadge>
  );
});
