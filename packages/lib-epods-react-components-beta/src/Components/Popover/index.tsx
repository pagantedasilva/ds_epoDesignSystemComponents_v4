import { ISmartCustomProps } from './typesStateful';
import { StatefulPopover as StatefulView } from './viewStateful';
import { ISmartProps } from './typesStateless';
import { StatelessPopover as StatelessView } from './viewStateless';

export type PopoverProps = ISmartCustomProps;
export type PopoverStatelessProps = ISmartProps;

export const StatefulPopover = StatefulView;
export const StatlessPopover = StatelessView;
