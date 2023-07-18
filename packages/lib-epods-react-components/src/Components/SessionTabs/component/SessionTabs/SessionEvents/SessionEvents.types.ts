export const SEARCHTYPE_COMBI = 'COMBI_SEARCH';
export const SEARCHTYPE_ENHANCED_COMBI = 'ENHANCED_COMBI_SEARCH';
export const SEARCHTYPE_DDOC = 'DDOC_SEARCH';
export const SEARCHTYPE_DRAWER = 'OPEN_DRAWER';
export const SEARCHTYPE_FIGURE = 'FIGURE_SEARCH';
export const SEARCHTYPE_SELECTION = 'SELECTION_SEARCH';
export const SEARCHTYPE_SIMILARITY = 'FIND_SIMILAR';

enum SessionEventTypes {
  SEARCHTYPE_MARKER = 'MARKER_SEARCH',
  SEARCHTYPE_FIGURE = 'FIGURE_SEARCH',
  SEARCHTYPE_SIMILARITY = 'FINDSIMILAR_SEARCH',
  SEARCHTYPE_DRAWER = 'OPEN_DRAWER',
  SEARCHTYPE_DDOC = 'DDOC_SEARCH',
  SEARCHTYPE_COMBI = 'COMBI_SEARCH',
  SEARCHTYPE_ENHANCED_COMBI = 'ENHANCED_COMBI_SEARCH',
  SEARCHTYPE_SELECTION = 'SELECTION_SEARCH',
  DOCUMENT_VIEW = 'VIEW',
}

interface EventItem {
  id: string;
  content: string;
  type: SessionEventTypes;
  last_modified: string;
}

const EventsMap = Object.freeze({
  [SessionEventTypes.SEARCHTYPE_MARKER]: SessionEventTypes.SEARCHTYPE_MARKER,
  [SessionEventTypes.SEARCHTYPE_FIGURE]: SEARCHTYPE_FIGURE,
  [SessionEventTypes.SEARCHTYPE_SIMILARITY]: SEARCHTYPE_SIMILARITY,
  [SessionEventTypes.SEARCHTYPE_DRAWER]: SEARCHTYPE_DRAWER,
  [SessionEventTypes.SEARCHTYPE_DDOC]: SEARCHTYPE_DDOC,
  [SessionEventTypes.SEARCHTYPE_COMBI]: SEARCHTYPE_COMBI,
  [SessionEventTypes.SEARCHTYPE_ENHANCED_COMBI]: SEARCHTYPE_ENHANCED_COMBI,
  [SessionEventTypes.SEARCHTYPE_SELECTION]: SEARCHTYPE_SELECTION,
  [SessionEventTypes.DOCUMENT_VIEW]: SessionEventTypes.DOCUMENT_VIEW,
});

export { SessionEventTypes, EventsMap };
export type { EventItem };
export type TStringFilterValue = string;
export type TDateFilterValue = { gte: number; lte: number };
export type TSizeFilterValue = { from: number; to: number };
export type TDrawerFilterValue = { name: string; id: number };
export type TFilterValue =
  | TStringFilterValue
  | TDateFilterValue
  | TSizeFilterValue
  | TDrawerFilterValue;
export type TFilterEntry = {
  value: string | TFilterValue[];
  op: 'not' | undefined;
  pqlLabel?: string;
  uiOrder?: number;
};
export type TMarkerVersion = {
  version: number;
  content: string | null;
};
export type TMarkerEntry = {
  name: string;
  title: string;
  versions?: TMarkerVersion[];
};
export interface IFilters {
  [key: string]: TFilterEntry[];
}
