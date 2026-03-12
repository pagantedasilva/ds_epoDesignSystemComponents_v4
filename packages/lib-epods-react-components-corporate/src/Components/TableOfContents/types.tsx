/**
 * Props for the TableOfContents component.
 *
 * @remarks
 * The component supports both uncontrolled (default link navigation)
 * and controlled (custom navigation via `onNavigate`) modes.
 */
export type TableOfContentsProps = {
  /**
   * Hierarchical collection of tree nodes to render.
   *
   * @remarks
   * Each node represents a single item in the table of contents.
   */
  items: TreeNode[];
  /**
   * Set Active item by default.
   *
   */
  activeElementId?: string;

  /**
   * Custom navigation handler.
   *
   * @param item - The tree node that was activated.
   *
   * @remarks
   * When provided:
   * - Default browser navigation will be prevented.
   * - The consumer becomes responsible for handling routing.
   *
   * When omitted:
   * - The component falls back to native `<a>` navigation.
   */
  onNavigate?: (item: TreeNode) => void;
};
export type FlatNode = {
  id: string;
  label: string;
  level: number;
  url: string;
  parentId: string | null;
  hasChildren: boolean;
};

export type TreeNode = {
  id: string;
  label: string;
  url: string;
  children?: TreeNode[];
};
