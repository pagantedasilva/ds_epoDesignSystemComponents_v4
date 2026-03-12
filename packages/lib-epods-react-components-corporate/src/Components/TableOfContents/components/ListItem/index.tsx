import React, { forwardRef } from 'react';
import { useStyletron } from 'styletron-react';
import { treeItemFocusStyles, treeTextStyles, treeIconWrapperStyles } from './styles';
import { FlatNode } from '../../types';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

type ListItemProps = {
  node: FlatNode;
  isFocused: boolean;
  isTabbable: boolean;
  isExpanded: boolean;
  onKeyDown: (e: React.KeyboardEvent) => void;
  onNavigate?: (item: FlatNode) => void;
  onToggle: (item: FlatNode) => void;
  setFocusedId: (id: string) => void;
};

export const ListItem = forwardRef<HTMLDivElement, ListItemProps>(
  ({ node, isFocused, isExpanded, onKeyDown, onNavigate, onToggle, setFocusedId, isTabbable }, ref) => {
    const [css] = useStyletron();
    const linkRef = React.useRef<HTMLAnchorElement>(null);

    return (
      <li
        role="treeitem"
        aria-level={node.level}
        aria-expanded={node.hasChildren ? isExpanded : undefined}
        aria-selected={isFocused}
      >
        <div
          ref={ref}
          tabIndex={isTabbable ? 0 : -1}
          onKeyDown={(e) => {
            onKeyDown(e);

            if (e.key !== 'Enter' && e.key !== ' ') return;

            e.preventDefault();

            linkRef.current?.click();
          }}
          className={`d-flex align-items-center py-xs rounded h6 ${css(treeItemFocusStyles(node, isFocused))}`}
        >
          {node.hasChildren && (
            <div
              className={`d-flex pr-xs pl-s  ${css(treeIconWrapperStyles)}`}
              onClick={() => {
                if (node.hasChildren) {
                  onToggle?.(node);
                }
              }}
            >
              <MIcon size="var(--epods--icon-tiny)" icon={isExpanded ? 'remove' : 'add'} />
            </div>
          )}

          <a
            ref={linkRef}
            tabIndex={-1}
            href={node.url}
            onClick={(e) => {
              if (!onNavigate) {
                // default browser nav
                return;
              }
              setFocusedId(node.id);

              e.preventDefault();

              onNavigate(node);
            }}
            className={`${css(treeTextStyles)}`}
          >
            {node.label}
          </a>
        </div>
      </li>
    );
  }
);

ListItem.displayName = 'ListItem';
