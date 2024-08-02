import React, { useState } from 'react';
import { Input } from '..';

import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs/blocks';
import { useStyletron } from '../../../Themes';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Button } from '../../Button';
import { Checkbox } from '../../Checkbox';
import { MIcon } from '../../Icon';
import { Popover } from '../../Popover';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

import { useSimpleFocusManager } from '../../../Lib/SimpleFocusManager';
import { Badge } from '../../Badge';
import { DialogFooter } from '../../Dialog';
import { Link } from '../../Link';
import items from './testData.json';
import { useHighlighterFilter } from '../../../Lib/HighlighterFilter';
import { popoverOverrides } from '../../../Components/Dropdown-button/overrides';
import { mergeOverrides } from 'baseui';
import { ItemWrapper, MainButtonOption } from '../../../Components/ItemList/DeclarativeView';
import { focusRingNoGap } from '../../../Themes/base/focusRing';

export default {
  title: 'Forms/Input/Patterns/Search List (Experimental)',
  component: Input,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const SearchList = () => {
  const [checkedItems, setCheckedItems] = useState(items);
  const [isOpen, setOpen] = useState(false);
  const { handleKeyDown, focusFirst, parentRef, inputRef } = useSimpleFocusManager();
  const { handleOnSearch, itemResults, Highlighter, setQuery, query } = useHighlighterFilter(items, [
    'brand',
    'type',
    'year',
  ]);

  const getChecked = () => {
    const checked = checkedItems.map(({ checked }) => checked);
    return checked.filter(Boolean).length;
  };

  const [itemsCount, setItemCount] = useState(getChecked());
  const [css] = useStyletron();

  const handleUpdate = (id: number) => {
    const item: any = checkedItems.find((item) => item.id === id);
    item.checked = !item.checked;

    setCheckedItems([...checkedItems]);
    setItemCount(getChecked());
  };

  const deselectAllCheckboxes = () => {
    checkedItems.forEach((item) => (item.checked = false));
    setCheckedItems([...checkedItems]);
    setItemCount(0);
  };

  return (
    <div
      className="d-flex align-items-stretch p-relative"
      style={{
        width: '250px',
      }}
    >
      <Popover
        inverted
        showArrow={false}
        onClickOutside={() => {
          setOpen(false);
          setQuery('');
        }}
        onEsc={() => {
          setOpen(false);
          setQuery('');
        }}
        placement="bottomLeft"
        overrides={mergeOverrides(
          popoverOverrides as any,
          {
            Body: {
              props: {
                className: css({
                  minWidth: !inputRef || !inputRef.current ? '300px' : inputRef.current.offsetWidth + 'px',
                }),
              },
            },
          } as any
        )}
        content={
          <div className="p-s">
            <div
              style={{ backgroundColor: 'var(--epods--color-brand-grey)' }}
              ref={parentRef}
              data-parent="focus-parent"
            >
              {itemResults.map((item, index) => {
                const concatItemString = `${item.brand} ${item.type} ${item.year}`;
                return (
                  <div key={index}>
                    <Checkbox
                      aria-label="Checkbox label"
                      data-attr="custom attr"
                      className={`test-class mb-xs`}
                      id={`test-id-${index}`}
                      name={`test-name-${index}`}
                      checked={item.checked}
                      onChange={() => {
                        handleUpdate(item.id);
                      }}
                      overrides={{
                        Input: {
                          props: {
                            onKeyDown: (e) => handleKeyDown(e, index, itemResults.length, inputRef.current.children[0]),
                            'data-kb-key': index,
                          },
                        },
                      }}
                      /* isListItem */
                    >
                      <div>
                        <Highlighter
                          highlightClassName={css({
                            color: `var(--epods--color-text-primary)`,
                            fontFamily: `var(--epods--font-base-bold)`,
                            background: 'transparent',
                          })}
                          className={'d-block text-ellipsis-1'}
                          searchWords={[query]}
                          autoEscape
                          textToHighlight={concatItemString}
                        />
                      </div>
                    </Checkbox>
                  </div>
                );
              })}
            </div>
            <DialogFooter className="border-top mt-s py-s justify-content-between">
              <Link as="button" onClick={() => deselectAllCheckboxes()}>
                Clear all
              </Link>
              <div>
                <Button
                  theme="primary"
                  onClick={() => {
                    setOpen(false);
                    setQuery('');
                  }}
                >
                  Send
                </Button>
              </div>
            </DialogFooter>
          </div>
        }
        isOpen={isOpen}
      >
        <Input
          tabIndex={0}
          name="name"
          id="id-input"
          data-test="test"
          value={query}
          placeholder="Search"
          aria-label="Real label"
          onFocus={() => setOpen(true)}
          clearable
          disableClearTooltip
          endEnhancer={
            <div className="d-flex align-items-center flex-basis-0">
              <Badge>{itemsCount}</Badge>
              <MIcon icon="keyboard_arrow_down" />
            </div>
          }
          onChange={handleOnSearch}
          className={
            isOpen &&
            (css({
              ...focusRingNoGap,
            }) as any)
          }
          overrides={{
            InputContainer: {
              props: {
                ref: inputRef,
                onKeyDown: (e) => {
                  if (e.keyCode === 40) {
                    e.preventDefault();
                    focusFirst();
                  }
                },
              },
            },
          }}
        />
      </Popover>
    </div>
  );
};
