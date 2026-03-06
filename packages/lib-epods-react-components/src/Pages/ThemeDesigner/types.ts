export interface ColorItem {
  label: string;
  id: string;
}
export interface ColorItemWithBefore extends ColorItem {
  before: React.ReactNode;
}
export type CategoryMap = Record<string, string | string[]>;
export type FlatVars = Record<string, string>;
export type DropdownVars = Record<string, Record<string, { label: string; id: string }>>;
export type NestedVars = Record<string, Record<string, string>>;
export type InputVars = NestedVars | FlatVars;
