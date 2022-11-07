export type TimelineMode = 'list' | 'grid';

export type SortOrder = 'asc' | 'desc';

export interface TimelineSort {
  onSortOrder: () => void;
  sortOrderDirection: SortOrder;
}

export interface TimelineEvent {
  status?: 'primary' | 'secondary' | 'outline';
  colour?: string;
  latest?: boolean;
  viewed: Date;
  id: string;
  date: Date;
  role: string;
  note: string;
  type: string;
  icon: string;
  name: string;
  mode?: TimelineMode;
  sort?: SortOrder;
  dissenting?: boolean | null | undefined;
  isCurrentUser?: boolean | null | undefined;
  action?: string | null | undefined;
  taskKey?: string | null | undefined;
}

export interface TimelineProps extends TimelineSort {
  isHistory: boolean;
  events: TimelineEvent[];
  expanded: boolean;
  onToggle: () => void;
  onDisplayMode: (mode: TimelineMode) => void;
  displayMode: TimelineMode;
  accessTime: number;
}

export interface TimelineActions extends TimelineSort {
  className?: string;
  onChange: (mode: TimelineMode) => void;
  onToggle: () => void;
  mode: TimelineMode;
  isTimelineExpanded: boolean;
}
