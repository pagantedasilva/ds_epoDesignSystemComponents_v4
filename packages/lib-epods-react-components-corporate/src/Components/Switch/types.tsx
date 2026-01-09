import { ToggleProps } from '@epo/epods-react-components/lib/Components/Toggle';

/**
 * @property {'left' | 'right'} [labelPlacement='left'] -
 * Determines the position of the label relative to the switch.
 * Use `'left'` to place the label before the switch or `'right'` to place it after.
 *
 * @default 'left'
 */
export type SwitchProps = Omit<ToggleProps, 'toggleSize' | 'innerLabels' | 'labelPlacement'> & {
  labelPlacement?: 'left' | 'right';
};
