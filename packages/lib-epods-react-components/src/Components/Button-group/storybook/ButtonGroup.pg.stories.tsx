import React from 'react';

import { IPropTypes } from './ButtonGroupDoc';
import { Button, TButton } from '../../Button';

import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { ButtonGroup } from '..';
import { Tooltip } from '../../Tooltip';
import { DropdownButton } from '../../Dropdown-button';
import { Badge } from '../../Badge';
import { TItem } from '../../Dropdown-button/types';
import { Popover, StatefulPopover } from '../../Popover';

export default {
  title: 'Drupal/Basics/Button-group',
  component: ButtonGroup,
  argTypes: {
    theme: {
      table: { category: 'Theming and layout' },
      options: ['primary', 'secondary', 'tertiary', 'toggle'],
    },
    disabled: { table: { category: 'Theming and layout' }, control: { type: 'boolean' } },
    shape: {
      table: { category: 'Theming and layout' },
      control: { type: 'select', options: ['default', 'pill', 'round', 'square', 'first', 'last'] },
      options: ['default', 'pill', 'round', 'square', 'first', 'last'],
    },
    size: {
      table: { category: 'Theming and layout' },
      control: { type: 'radio', options: ['mini', 'compact', 'default'] },
      options: ['mini', 'compact', 'default'],
    },
    children: { table: { disable: true } },
    disableKeyboardSupport: { table: { category: 'Theming and layout' }, control: { type: 'boolean' } },
    mode: {
      table: { disable: true, category: 'Managed properties' },
      control: { type: 'radio', options: ['radio', 'checkbox'] },
      options: ['radio', 'checkbox'],
    },
    selected: { table: { disable: true } },
    initialState: { table: { disable: true } },
    columnGap: { table: { disable: true } },
    onClick: { table: { disable: true } },
    ariaLabel: { table: { disable: true } },
    id: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      source: {
        type: 'code', // It shows all code of story not only the button definition
        code: `export const Example = (args: IExampleProps) => {
	const [selected, setSelected] = React.useState<any>([2]);
	const initialState = [
		{ id: 1, label: 'Item one', checked: true },
		{ id: 2, label: 'Item two', checked: true },
		{ id: 3, label: 'Item three', checked: false },
		{ id: 4, label: 'Item four', checked: true },
	];
	const [items, setItems] = React.useState(initialState);

	const onClickHandle = (_event, index) => {
		if (index >= 0) {
			if (args.mode === 'checkbox') {
				if (!selected.includes(index)) {
					setSelected([...selected, index]);
				} else {
					setSelected(selected.filter(value => value !== index));
				}
			} else {
				setSelected(index);
			}
		}
	};

	const WithPopover = ({ ...args }: any) => {
		const [isOpenPopover, setIsOpenPopover] = React.useState<boolean>(false);
		const spanRefPopover = React.useRef<any>(null);
		return (
			<>
				<span ref={spanRefPopover}>
					<Popover
						isOpen={isOpenPopover}
						content={<PlaceholderComponent />}
						placement="top"
						onClickOutside={() => setIsOpenPopover(false)}
						onClick={() => setIsOpenPopover(true)}
						onEsc={() => setIsOpenPopover(false)}
						mountNode={spanRefPopover.current}>
						<Button {...args}></Button>
					</Popover>
				</span>
			</>
		);
	};

	return (
		<div className="p-m">
			<ButtonGroup {...args} id="id-group" aria-label="ButtonGroup" onClick={onClickHandle} selected={selected}>
				<TButton
					tooltip={{
						content: 'Go to applications',
						placement: 'bottomLeft',
					}}
					iconBefore="apps"
					aria-label="Apps"
				></TButton>
				<Button>Manager</Button>
				<Button iconBefore="pin">Favorites</Button>
				<DropdownButton
					icon="create"
					buttongroupShape="square"
					multiselect
					styleListContainer={{
						width: '300px',
					}}
					onItemSelect={(data: any) => {
						const { item } = data;

						const newArrayState = items.map(localItem => {
							if (localItem.id !== item.id) {
								return localItem;
							}

							return {
								...localItem,
								checked: !item.checked,
							};
						});

						setItems(newArrayState);
					}}
					items={items}
				>
					<Badge theme="green" className="ml-xs" size={args.size}>
						{items.reduce((acc: number, item: TItem) => (item.checked ? ++acc : acc), 0)}
					</Badge>
				</DropdownButton>
				<WithPopover iconAfter="tune">Options</WithPopover>
			</ButtonGroup>
		</div>
	);
};`,
      },
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          {/* <Title />
			<Subtitle />
			<Description /> */}
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
          {/* <Stories /> */}
        </div>
      ),
    },
  },
};

export const PlaygroundLite = (args: IPropTypes) => {
  const [selected, setSelected] = React.useState<any>([2]);
  const initialState = [
    { id: 1, label: 'Item one', checked: true },
    { id: 2, label: 'Item two', checked: true },
    { id: 3, label: 'Item three', checked: false },
    { id: 4, label: 'Item four', checked: true },
  ];
  const [items, setItems] = React.useState(initialState);

  const onClickHandle = (_event, index) => {
    if (index >= 0) {
      setSelected(index);
    }
  };

  const WithPopover = ({ ...args }: any) => {
    const [isOpenPopover, setIsOpenPopover] = React.useState<boolean>(false);
    const spanRefPopover = React.useRef<any>(null);
    return (
      <>
        <span ref={spanRefPopover}>
          <Popover
            isOpen={isOpenPopover}
            content={<PlaceholderComponent />}
            placement="top"
            onClickOutside={() => setIsOpenPopover(false)}
            onClick={() => setIsOpenPopover(true)}
            onEsc={() => setIsOpenPopover(false)}
            mountNode={spanRefPopover.current}
          >
            <Button {...args}></Button>
          </Popover>
        </span>
      </>
    );
  };

  return (
    <div className="p-m d-flex" style={{ height: '250px' }}>
      <div className="mr-s">
        <ButtonGroup {...args} id="id-group" aria-label="ButtonGroup" onClick={onClickHandle} selected={selected}>
          <TButton
            tooltip={{
              content: 'Go to applications',
              placement: 'bottomLeft',
            }}
            iconBefore="apps"
            aria-label="Apps"
          ></TButton>
          <Button>Manager</Button>
          <Button iconBefore="pin">Favorites</Button>
          <DropdownButton
            icon="mode_edit"
            multiselect
            styleListContainer={{
              width: '300px',
            }}
            onItemSelect={(data: any) => {
              const { item } = data;

              const newArrayState = items.map((localItem) => {
                if (localItem.id !== item.id) {
                  return localItem;
                }

                return {
                  ...localItem,
                  checked: !item.checked,
                };
              });

              setItems(newArrayState);
            }}
            items={items}
          >
            <Badge theme="green" className="ml-xs" size={args.size}>
              {items.reduce((acc: number, item: TItem) => (item.checked ? ++acc : acc), 0)}
            </Badge>
          </DropdownButton>
          <WithPopover iconAfter="tune">Options</WithPopover>
        </ButtonGroup>
      </div>
      <div>
        <ButtonGroup {...args}>
          <Button>Test 001</Button>
          <Button>Test 002</Button>
          <Button>Test 003</Button>
        </ButtonGroup>
      </div>
    </div>
  );
};
