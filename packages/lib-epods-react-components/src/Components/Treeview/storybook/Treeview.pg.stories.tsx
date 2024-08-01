import React from 'react';

import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs';
import { flattenTree, LabelArrow, LabelCheckBox, LabelIcon, TreeItem } from '../';
import { useStyletron } from '../../../Themes';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Badge } from '../../Badge';
import { Card } from '../../Card';
import { TreeView } from '../index';
import { Label, LabelActions, LabelContainer } from '../viewTreeItem';
export default {
  title: 'Drupal/Navigation/Treeview',
  component: TreeView,
  argTypes: {
    data: { table: { disable: true } },
    onBlur: { table: { disable: true } },
    onSelect: { table: { disable: true } },
    nodeRenderer: { table: { disable: true } },
    onExpand: { table: { disable: true } },
    multiSelect: { table: { disable: true } },
    propagateSelect: { table: { disable: true } },
    propagateSelectUpwards: { table: { disable: true } },
    propagateCollapse: { table: { disable: true } },
    expandOnKeyboardSelect: { table: { disable: true } },
    togglableSelect: { table: { disable: true } },
    defaultExpandedIds: { table: { disable: true } },
    defaultSelectedIds: { table: { disable: true } },
    defaultDisabledIds: { table: { disable: true } },
    clickAction: { table: { disable: true } },
    // -----------------------------------
    // -----------------------------------
    showChevrons: { table: { category: 'Non-properties' }, type: 'boolean', defaultValue: true },
    showIcons: { table: { category: 'Non-properties' }, type: 'boolean', defaultValue: true },
    showCheckboxes: { table: { category: 'Non-properties' }, type: 'boolean', defaultValue: true },
    showExtraInfo: { table: { category: 'Non-properties' }, type: 'boolean', defaultValue: true },
    // -----------------------------------
    id: { table: { disable: true } },
    inputRef: { table: { disable: true } },
    key: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    name: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    'input-props': { table: { disable: true } },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      source: {
        type: 'code',
        code: `const folder = {
					name: '',
					children: [
						{
							icon: 'folder', name: 'Fruits',
							extra: 'extra',
							children: [
								{ icon: 'mode_edit', name: 'Avocados', id: 'Avocados' },
								{ icon: 'mode_edit', name: 'Bananas' },
								{ icon: 'mode_edit', name: 'Berries' },
								{ icon: 'mode_edit', name: 'Oranges' },
								{ icon: 'mode_edit', name: 'Pears' },
							],
						},
						{
							icon: 'folder', name: 'Drinks',
							children: [
								{ icon: 'mode_edit', name: 'Apple Juice' },
								{ icon: 'mode_edit', name: 'Chocolate' },
								{ icon: 'mode_edit', name: 'Coffee' },
								{
									icon: 'folder', name: 'Tea',
									children: [
										{ icon: 'mode_edit', name: 'Black Tea' },
										{ icon: 'mode_edit', name: 'Green Tea' },
										{ icon: 'mode_edit', name: 'Red Tea' },
										{ icon: 'mode_edit', name: 'Matcha' },
									],
								},
							],
						},
						{
							icon: 'folder', name: 'Vegetables',
							children: [
								{ icon: 'mode_edit', name: 'Beets' },
								{ icon: 'mode_edit', name: 'Carrots' },
								{ icon: 'mode_edit', name: 'Celery' },
								{ icon: 'mode_edit', name: 'Lettuce' },
								{ icon: 'mode_edit', name: 'Onions' },
							],
						},
					],
				};
				const data = flattenTree(folder);
			
				const [text, setText] = React.useState('');
				const [selected, setSelected] = React.useState<any>(null);
				const [css] = useStyletron();
				const tifOptions = selected && Array.from(selected).map((value, key) => <p>{data[value as any].name}</p>);
				return (
					<div style={{ background: 'var(--epods--color-bg-canvas)', height: '500px', display: 'flex' }}>
						<div
							style={{
								width: '350px',
								padding: '2px',
								margin: '-2px',
								background: 'var(--epods--color-bg)',
								boxShadow: 'var(--epods--box-shadow-second-right)',
								height: '100%',
								overflowX: 'hidden',
								overflowY: 'auto',
							}}
						>
							<TreeView
								data={data}
								aria-label="Checkbox tree"
								multiSelect
								propagateSelect
								propagateSelectUpwards
								defaultSelectedIds={[2, 3]}
								defaultDisabledIds={[4, 5]}
								onClick={({ ...rest }) => console.log('::- onClick :: ', rest)}
								onFocus={({ ...rest }) => console.log('::- onFocus :: ', rest)}
								onSelect={({ treeState }) => {
									console.log(treeState.selectedIds);
									setSelected(treeState.selectedIds);
								}}
								onExpand={({ isExpanded, element }) => isExpanded && setText(element.name)}
								togglableSelect
								nodeRenderer={({
									element,
									isBranch,
									isExpanded,
									isSelected,
									isHalfSelected,
									getNodeProps,
									handleSelect,
									handleExpand,
								}) => {
									return (
										<TreeItem
											{...getNodeProps({ onClick: handleExpand })}
											onFocus={() => setText(element.name)}
										>
											<LabelContainer>
												{args.showChevrons && <LabelArrow isOpen={isExpanded} isBranch={isBranch} />}
												{args.showCheckboxes && <LabelCheckBox
													onClick={e => {
														handleSelect(e);
														e.stopPropagation();
													}}
													variant={isHalfSelected ? 'some' : isSelected ? 'all' : 'none'}
												/>}
												{args.showIcons && <LabelIcon icon={element.icon} />}
												<Label>{element.name}</Label>
												{args.showExtraInfo && <LabelActions>
													100{' '}
													<Badge className="ml-s" theme="green">
														1
													</Badge>
												</LabelActions>}
											</LabelContainer>
										</TreeItem>
									);
								}}
							/>
						</div>
						<div className={'p-m ' + css({ display: 'flex', flex: '1' })}>
							{text && (
								<Card icon="attachment" header={text} className={'mr-m ' + css({ flex: '1' })}>
									<p>
										Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
										labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
										laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in
										voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
										cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
									</p>
								</Card>
							)}
							<Card icon="attachment" header="Seleted items" className={css({ flex: '1' })}>
								{tifOptions}
							</Card>
						</div>
					</div>
				);`,
      },
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
  },
};

export const PlaygroundLite = (args: any) => {
  const folder = {
    name: '',
    children: [
      {
        icon: 'folder',
        name: 'Fruits',
        extra: 'extra',
        children: [
          { icon: 'mode_edit', name: 'Avocados', id: 'Avocados' },
          { icon: 'mode_edit', name: 'Bananas' },
          { icon: 'mode_edit', name: 'Berries' },
          { icon: 'mode_edit', name: 'Oranges' },
          { icon: 'mode_edit', name: 'Pears' },
        ],
      },
      {
        icon: 'folder',
        name: 'Drinks',
        children: [
          { icon: 'mode_edit', name: 'Apple Juice' },
          { icon: 'mode_edit', name: 'Chocolate' },
          { icon: 'mode_edit', name: 'Coffee' },
          {
            icon: 'folder',
            name: 'Tea',
            children: [
              { icon: 'mode_edit', name: 'Black Tea' },
              { icon: 'mode_edit', name: 'Green Tea' },
              { icon: 'mode_edit', name: 'Red Tea' },
              { icon: 'mode_edit', name: 'Matcha' },
            ],
          },
        ],
      },
      {
        icon: 'folder',
        name: 'Vegetables',
        children: [
          { icon: 'mode_edit', name: 'Beets' },
          { icon: 'mode_edit', name: 'Carrots' },
          { icon: 'mode_edit', name: 'Celery' },
          { icon: 'mode_edit', name: 'Lettuce' },
          { icon: 'mode_edit', name: 'Onions' },
        ],
      },
    ],
  };
  const data = flattenTree(folder);

  const [text, setText] = React.useState('');
  const [selected, setSelected] = React.useState<any>(null);
  const [css] = useStyletron();
  const tifOptions = selected && Array.from(selected).map((value, key) => <p>{data[value as any].name}</p>);
  return (
    <div style={{ background: 'var(--epods--color-bg-canvas)', height: '500px', display: 'flex' }}>
      <div
        style={{
          width: '350px',
          padding: '2px',
          margin: '-2px',
          background: 'var(--epods--color-bg)',
          boxShadow: 'var(--epods--box-shadow-second-right)',
          height: '100%',
          overflowX: 'hidden',
          overflowY: 'auto',
        }}
      >
        <TreeView
          data={data}
          aria-label="Checkbox tree"
          multiSelect
          propagateSelect
          propagateSelectUpwards
          defaultSelectedIds={[2, 3]}
          defaultDisabledIds={[4, 5]}
          onClick={({ ...rest }) => console.log('::- onClick :: ', rest)}
          onFocus={({ ...rest }) => console.log('::- onFocus :: ', rest)}
          onSelect={({ treeState }) => {
            console.log(treeState.selectedIds);
            setSelected(treeState.selectedIds);
          }}
          onExpand={({ isExpanded, element }) => isExpanded && setText(element.name)}
          togglableSelect
          nodeRenderer={({
            element,
            isBranch,
            isExpanded,
            isSelected,
            isHalfSelected,
            getNodeProps,
            handleSelect,
            handleExpand,
          }) => {
            return (
              <TreeItem {...getNodeProps({ onClick: handleExpand })} onFocus={() => setText(element.name)}>
                <LabelContainer>
                  {args.showChevrons && <LabelArrow isOpen={isExpanded} isBranch={isBranch} />}
                  {args.showCheckboxes && (
                    <LabelCheckBox
                      onClick={(e) => {
                        handleSelect(e);
                        e.stopPropagation();
                      }}
                      variant={isHalfSelected ? 'some' : isSelected ? 'all' : 'none'}
                    />
                  )}
                  {args.showIcons && <LabelIcon icon={element.icon} />}
                  <Label>{element.name}</Label>
                  {args.showExtraInfo && (
                    <LabelActions>
                      100{' '}
                      <Badge className="ml-s" theme="green">
                        1
                      </Badge>
                    </LabelActions>
                  )}
                </LabelContainer>
              </TreeItem>
            );
          }}
        />
      </div>
      <div className={'p-m ' + css({ display: 'flex', flex: '1' })}>
        {text && (
          <Card icon="attachment" header={text} className={'mr-m ' + css({ flex: '1' })}>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
              ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
              fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
              mollit anim id est laborum.
            </p>
          </Card>
        )}
        <Card icon="attachment" header="Seleted items" className={css({ flex: '1' })}>
          {tifOptions}
        </Card>
      </div>
    </div>
  );
};
