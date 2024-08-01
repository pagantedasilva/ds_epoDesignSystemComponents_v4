import * as React from 'react';

import { List } from '..';
import { MIcon } from '../../Icon';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';
import { Button } from '../../Button';
import { TItem } from '../types';

export default {
  title: 'Information/List/Patterns/keybinding',
  component: List,
  argTypes: {},
  parameters: {
    docs: {
      source: {
        type: 'code',
        code: ``,
      },
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

const getItemLabel = (item: TItem) => {
  return (
    <div className="d-flex justify-content-between align-items-center">
      <div className="d-flex flex-column flex-grow-1">
        <div>{item.label}</div>
      </div>
      {item.selected && (
        <div
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
          }}
        >
          <Button
            size="compact"
            theme="tertiary-phantom"
            tabIndex={-1}
            className="option-action border-light ml-s force-square-height-based"
          >
            <MIcon icon="delete" size="small" title="delete" />
          </Button>
        </div>
      )}
    </div>
  );
};

export const Icons = () => {
  const [items, setItems] = React.useState<TItem[]>([
    { id: '1', label: 'Item One', icon: 'mode_edit' },
    { id: '2', label: 'Item Two', icon: 'search' },
    { id: '3', label: 'Item Three', icon: false },
    { id: '4', label: 'Item Four', icon: false },
  ]);

  function getNextFocusableElement(currentElement, shift) {
    const focusableElements = document.querySelectorAll(
      'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const currentIndex = Array.from(focusableElements).indexOf(currentElement);

    if (currentIndex !== -1) {
      const nextIndex = (currentIndex + shift) % focusableElements.length;
      return focusableElements[nextIndex];
    }

    return null;
  }

  const focusNext = () => {
    const nextItem = getNextFocusableElement(document.activeElement, 1) as any;
    nextItem?.focus();
  };

  const focusPrev = () => {
    const nextItem = getNextFocusableElement(document.activeElement, -1) as any;
    nextItem?.focus();
  };

  function getItemToDelete() {
    const deletableElement = document.querySelectorAll('li[aria-selected="true"][delete-control="delete"]');
    if (deletableElement.length > 0) {
      return deletableElement[0];
    }
    return null;
  }

  const listItemStyle = ({ $isHighlighted, selected, ...rest }: { $isHighlighted: boolean } & any) => {
    const listItemColor = $isHighlighted ? 'var(--epods--color-text-primary)' : 'var(--epods--color-text-primary)';

    return {
      color: listItemColor,
      marginLeft: 'var(--epods--space-inset-xs)',
      marginRight: 'var(--epods--space-inset-xs)',
      paddingLeft: 'var(--epods--space-inset-s)',
      paddingRight: 'var(--epods--space-inset-s)',
      paddingTop: 'var(--epods--space-inset-xs)',
      paddingBottom: 'var(--epods--space-inset-xs)',
      lineHeight: 'var(--epods--line-height-p)',
      backgroundColor: $isHighlighted
        ? 'var(--epods--color-bluegrey-50)'
        : selected
          ? 'var(--epods--color-bg-active)'
          : 'none',
      border: 'var(--epods--list-item-transparent-border)',
      ':hover': {
        backgroundColor: selected ? 'var(--epods--color-bg-active)' : 'var(--epods--color-bluegrey-50)',
      },
    };
  };

  return (
    <>
      <Button className="mb-l">Focusable button 1</Button>

      <List
        styleListContainer={{
          width: '300px',
          boxShadow: '0 0 0 transparent',
        }}
        onItemSelect={(item: any) => {
          setItems(
            items.map((i) => {
              if (i.id == item.item.id) {
                return { ...i, selected: true };
              } else {
                return { ...i, selected: false };
              }
            })
          );
        }}
        items={items}
        overrides={{
          List: {
            props: {
              onKeyDownCapture: (e) => {
                if (!e.shiftKey && e.key === 'Tab') {
                  focusNext();
                  focusPrev();
                }
                if (e.shiftKey && e.key === 'Tab') {
                  focusPrev();
                  focusNext();
                }

                if (!e.shiftKey && e.key === 'Delete') {
                  const id = items.filter((i) => {
                    if (i.selected) {
                      return i;
                    }
                  });
                  if (id.length > 0) {
                    alert('Delete selected item ' + id[0].id);
                  }
                }

                if (e.shiftKey && e.key === 'Delete') {
                  getItemToDelete() && alert('Delete highlighted item ' + getItemToDelete()?.getAttribute('delete-id'));
                }
              },
            },
          },
          Option: {
            props: {
              getItemLabel,
              overrides: {
                ListItem: {
                  style: listItemStyle,
                  props: ({ ...restItemProps }) => {
                    return {
                      ...restItemProps,
                      'delete-id': restItemProps.item.id,
                      'delete-control': 'delete',
                      selected:
                        items.filter((i) => {
                          if (i.selected && i.id == restItemProps.item.id) {
                            return i;
                          }
                        }).length == 1,
                    };
                  },
                },
              },
            },
          },
        }}
      />

      <Button className="mt-l">Focusable Button 2</Button>
    </>
  );
};
