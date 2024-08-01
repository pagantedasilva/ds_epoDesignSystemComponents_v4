import Fuse from 'fuse.js';
import React, { useState } from 'react';
import Highlighter from 'react-highlight-words';

import { Primary } from '@storybook/addon-docs';
import { useStyletron } from '../../../Themes';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Checkbox } from '../../Checkbox';
import { Dialog } from '../../Dialog';
import { Input } from '../../Input';
import { Sidebar, SidebarGroup, SidebarItem } from '../../Sidebar';
import items from './testDataSidebar.json';

export default {
  title: 'Filters/FilterOnSidebar',
  component: Dialog,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        type: 'code',
        code: `<>
				<Input
					placeholder="Search"
					aria-label="Search input"
					onChange={handleOnSearch}
					iconBefore="search"
					clearable
					value={query}
					className="my-m"
				/>
				<div style={{ backgroundColor: 'var(--epods--color-brand-grey)', padding: '16px' }}>
					{itemResults.map((item, index) => {
						const concatItemString = \`\${item.brand} \${item.type} \${item.year}\`;
						return (
							<div key={index}>
								<Checkbox
									aria-label="Checkbox label"
									data-attr="custom attr"
									className={\`test-class mb-m\`}
									id={\`test-id-\${index}\`}
									name={\`test-name-\${index}\`}
									checked={item.checked}
									onChange={() => {
										handleUpdate(item.id);
									}}
								>
									<Highlighter
										highlightClassName={css({
											color: \`var(--epods--color-text-primary)\`,
											fontFamily: \`var(--epods--font-base-bold)\`,
											background: 'transparent',
										})}
										searchWords={[query]}
										autoEscape
										textToHighlight={concatItemString}
									/>
								</Checkbox>
							</div>
						);
					})}
				</div>
			</>`,
      },
    },
  },
};

export const DialogLogicBody = ({ updateItemsCount }: any) => {
  const [checkedItems, setCheckedItems] = useState(items);
  const [query, setQuery] = useState('');
  const [css] = useStyletron();

  const options = {
    includeScore: true,
    keys: ['brand', 'type', 'year'],
  };

  const fuse = new Fuse(items, options);

  const results = fuse.search(query);
  const itemResults = query ? results.map((result) => result.item) : items;

  function handleOnSearch({ currentTarget = {} }: any) {
    const { value } = currentTarget;
    setQuery(value);
  }

  const handleUpdate = (id: number) => {
    const item = checkedItems.find((item: any) => item.id === id);
    if (item) {
      item.checked = !item.checked;
    }
    setCheckedItems([...checkedItems]);

    const checked = checkedItems.map(({ checked }) => checked);
    const numberOfChecked = checked.filter(Boolean).length;
    updateItemsCount(numberOfChecked);
  };

  return (
    <>
      <Input
        placeholder="Search"
        aria-label="Search input"
        onChange={handleOnSearch}
        iconBefore="search"
        clearable
        value={query}
        className="my-m"
      />
      <div style={{ backgroundColor: 'var(--epods--color-brand-grey)', padding: '16px' }}>
        {itemResults.map((item, index) => {
          const concatItemString = `${item.brand} ${item.type} ${item.year}`;
          return (
            <div key={index}>
              <Checkbox
                aria-label="Checkbox label"
                data-attr="custom attr"
                className={`test-class mb-m`}
                id={`test-id-${index}`}
                name={`test-name-${index}`}
                checked={item.checked}
                onChange={() => {
                  handleUpdate(item.id);
                }}
              >
                <Highlighter
                  highlightClassName={css({
                    color: `var(--epods--color-text-primary)`,
                    fontFamily: `var(--epods--font-base-bold)`,
                    background: 'transparent',
                  })}
                  searchWords={[query]}
                  autoEscape
                  textToHighlight={concatItemString}
                />
              </Checkbox>
            </div>
          );
        })}
      </div>
    </>
  );
};

export const Example = () => {
  const [isVisible, setVisible] = useState(true);
  const [css] = useStyletron();

  return (
    <div
      className={css({
        backgroundColor: 'var(--epods--color-bg-canvas)',
        height: '600px',
        display: 'flex',
        overflow: 'hidden',
      })}
    >
      <div
        className={css({
          backgroundColor: 'var(--epods--color-bg)',
          height: '100%',
        })}
      >
        <Sidebar
          className="  "
          widthExpanded={'300px'}
          defaultIsCollapsed={false}
          onChange={(data: any) => {
            setVisible(!data.isCollapsed);
          }}
          bottomGroup={<hr className="m-0 p-0" />}
        >
          <>
            {isVisible && (
              <div className="px-s">
                <DialogLogicBody />
              </div>
            )}
            {isVisible && <label className="text-bold text-ds px-s my-s">Group 01</label>}
            <SidebarGroup aria-label="Primary">
              <SidebarItem icon="mode_edit" href="javascript:void(0)">
                Menu item
              </SidebarItem>
              <SidebarItem icon="mode_edit" href="javascript:void(0)" isactive="true">
                Medium menu item
              </SidebarItem>
            </SidebarGroup>

            {isVisible && <label className="text-bold text-ds px-s my-s">Group 02</label>}
            <SidebarGroup aria-label="Primary">
              <SidebarItem icon="mode_edit" href="javascript:void(0)">
                Menu item
              </SidebarItem>
              <SidebarItem icon="mode_edit" href="javascript:void(0)">
                Menu item
              </SidebarItem>
              <SidebarItem icon="mode_edit" href="javascript:void(0)">
                Menu item
              </SidebarItem>
              <SidebarItem icon="mode_edit" href="javascript:void(0)">
                Menu item
              </SidebarItem>
              <SidebarItem icon="mode_edit" href="javascript:void(0)">
                Menu item
              </SidebarItem>
              <SidebarItem icon="mode_edit" href="javascript:void(0)">
                Menu item
              </SidebarItem>
            </SidebarGroup>
          </>
        </Sidebar>
      </div>
      <div className={css({ display: 'flex', flex: '1' }) + ' border border-light border-left-0 '}>
        <div className={`p-m m-m bg border border-light rounded`}>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
            ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
            nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum.
          </p>
        </div>
      </div>
    </div>
  );
};
