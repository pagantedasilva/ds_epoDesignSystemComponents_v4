import React from 'react';

import { Button } from '../../../Button';
import { StatefulTooltip } from '../../../Tooltip';
import { getStorybookBaseTableConfig } from '../../../../Utilities/types/SharedProps';
import { ButtonGroup, ButtonGroupProps as BGProps } from '../..';
import { useFocusManager } from '../../../../Lib/FocusManager';
import { Textarea } from '../../../Textarea';
import { useStyletron } from '../../../../Themes';
import { IDummyProps } from '../../types';
import { ButtonGroup as BaseComponentButtonGroup, ButtonGroupProps } from '../../base';
import { DropdownButton } from '../../../Dropdown-button';

export default {
  title: 'Basics/ButtonGroup',
  component: ButtonGroup,
  argTypes: {
    theme: { table: { category: 'Theming and layout' } },
    disabled: { table: { category: 'Theming and layout' } },
    shape: { table: { category: 'Theming and layout', disable: true } },
    size: { table: { category: 'Theming and layout', disable: true } },
    children: { table: { category: 'Content' } },
    mode: { table: { category: 'Control' } },
    selected: { table: { category: 'Control' } },
    onClick: { table: { category: 'Events' } },
    ariaLabel: { table: { disable: true } },
    id: { table: { category: 'Root item properties' } },
    ...getStorybookBaseTableConfig,
  },
  parameters: {
    docs: {
      source: {
        type: 'code', // It shows all code of story not only the button definition
      },
      description: {
        component:
          'Buttons provide cues for actions and events. These fundamental components allow users to process actions or navigate an experience.',
      },
    },
  },
};

const clickControl = (args: IDummyProps | ButtonGroupProps, selected: number[], index: number, setSelected: any) => {
  // TODO: check for setSelected type, should not be any
  if (index >= -1) {
    if (args.mode === 'checkbox') {
      if (!selected.includes(index)) {
        setSelected([...selected, index]);
      } else {
        setSelected(selected.filter((value) => value !== index));
      }
    } else {
      setSelected(index);
    }
  }
};

export const Info = (args: BGProps) => {
  const [selected, setSelected] = React.useState<any>([4]);
  const myRef = React.createRef<any>();

  const onClickHandle = (_event: MouseEvent, index: number) => {
    clickControl(args, selected, index, setSelected);
  };

  //fix any type
  function ToolbarButton(props: any) {
    let focusManager = useFocusManager();
    let onKeyDown = (e: { key: any }) => {
      switch (e.key) {
        case 'ArrowRight':
          focusManager.focusNext({ wrap: true });
          break;
        case 'ArrowLeft':
          focusManager.focusPrevious({ wrap: true });
          break;
      }
    };

    return <Button onKeyDown={onKeyDown} {...props} />;
  }

  return (
    <ButtonGroup
      id="id-group"
      aria-label="asdf"
      root-ref={myRef}
      className="mr-xs"
      onClick={(_event: any, index: any) => onClickHandle(_event, index)}
      selected={selected}
      {...args}
    >
      <Button shape="first">Primary</Button>
      <Button iconBefore="mode_edit">Primary</Button>
      <Button iconAfter="mode_edit">Primary</Button>
      <Button iconBefore="mode_edit" aria-label="edit"></Button>
      <Button>Primary</Button>
      <Button>Primary</Button>
      <Button disabled>Primary</Button>
      <Button shape="last">Primary</Button>
    </ButtonGroup>
  );
};

export const Variants = (args: BGProps) => {
  const [selected, setSelected] = React.useState<any>([4]);

  const onClickHandle = (_event: MouseEvent, index: number) => {
    clickControl(args, selected, index, setSelected);
  };
  return (
    <>
      <ButtonGroup
        {...args}
        mode={args.mode}
        theme="primary"
        onClick={(_event: any, index: any) => onClickHandle(_event, index)}
        selected={selected}
      >
        <Button>Primary</Button>
        <Button iconBefore="mode_edit">Primary</Button>
        <Button iconAfter="mode_edit">Primary</Button>
        <Button iconBefore="mode_edit"></Button>
        <Button>Primary</Button>
        <Button>Primary</Button>
        <Button disabled>Primary</Button>
        <Button>Primary</Button>
      </ButtonGroup>
      <ButtonGroup
        {...args}
        mode={args.mode}
        theme="secondary"
        className="mt-m"
        onClick={(_event: any, index: any) => onClickHandle(_event, index)}
        selected={selected}
      >
        <Button>Secondary</Button>
        <Button iconBefore="mode_edit">Secondary</Button>
        <Button iconAfter="mode_edit">Secondary</Button>
        <Button iconBefore="mode_edit" aria-label="edit"></Button>
        <Button>Secondary</Button>
        <Button>Secondary</Button>
        <Button disabled>Secondary</Button>
        <Button>Secondary</Button>
      </ButtonGroup>

      <ButtonGroup
        {...args}
        mode={args.mode}
        theme={'tertiary'}
        className="mt-m"
        onClick={(_event: any, index: any) => onClickHandle(_event, index)}
        selected={selected}
      >
        <Button>Tertiary</Button>
        <Button iconBefore="mode_edit">Tertiary</Button>
        <Button iconAfter="mode_edit">Tertiary</Button>
        <Button aria-hidden="true" iconBefore="mode_edit"></Button>
        <Button>Tertiary</Button>
        <Button>Tertiary</Button>
        <Button disabled>Tertiary</Button>
        <Button>Tertiary</Button>
      </ButtonGroup>

      <ButtonGroup
        {...args}
        mode={args.mode}
        theme="toggle"
        className="mt-m"
        onClick={(_event: any, index: any) => onClickHandle(_event, index)}
        selected={selected}
      >
        <Button>Toggle</Button>
        <Button iconBefore="mode_edit">Toggle</Button>
        <Button iconAfter="mode_edit">Toggle</Button>
        <Button aria-hidden="true" iconBefore="mode_edit"></Button>
        <Button>Toggle</Button>
        <Button disabled>Toggle</Button>
        <Button>Toggle</Button>
      </ButtonGroup>
    </>
  );
};

export const Icon = (args: BGProps) => {
  const [selected, setSelected] = React.useState<any>([4]);

  const onClickHandle = (_event: MouseEvent, index: number) => {
    clickControl(args, selected, index, setSelected);
  };
  return (
    <ButtonGroup
      {...args}
      mode={args.mode}
      onClick={(_event: any, index: any) => onClickHandle(_event, index)}
      selected={selected}
    >
      <Button iconBefore="mode_edit">Primary</Button>
      <Button iconAfter="mode_edit">Primary</Button>
      <Button aria-hidden="true" iconBefore="mode_edit"></Button>
    </ButtonGroup>
  );
};

export const Disabled = (args: BGProps) => {
  const [selected, setSelected] = React.useState<any>([4]);

  const onClickHandle = (_event: MouseEvent, index: number) => {
    clickControl(args, selected, index, setSelected);
  };
  return (
    <ButtonGroup
      {...args}
      mode={args.mode}
      disabled
      onClick={(_event: any, index: any) => onClickHandle(_event, index)}
      selected={selected}
    >
      <Button>Disabled</Button>
      <Button iconBefore="mode_edit">Disabled</Button>
      <Button iconAfter="mode_edit">Disabled</Button>
      <Button aria-hidden="true" iconBefore="mode_edit"></Button>
      <Button>Disabled</Button>
      <Button>Disabled</Button>
      <Button disabled>Disabled</Button>
      <Button>Disabled</Button>
    </ButtonGroup>
  );
};

export const Tooltips = (args: BGProps) => {
  const [selected, setSelected] = React.useState<any>([4]);

  const onClickHandle = (_event: MouseEvent, index: number) => {
    clickControl(args, selected, index, setSelected);
  };

  return (
    <ButtonGroup theme="toggle">
      <StatefulTooltip content={'Tooltip for left button'}>
        <span>
          <Button iconBefore="library_books" shape="first" />
        </span>
      </StatefulTooltip>
      <StatefulTooltip content={'Tooltip for right button'}>
        <span>
          <Button iconBefore="collections_bookmark" shape="last" />
        </span>
      </StatefulTooltip>
    </ButtonGroup>
  );
};

export const Size = (args: BGProps) => {
  const [selected, setSelected] = React.useState<any>([4]);

  const onClickHandle = (_event: MouseEvent, index: number) => {
    clickControl(args, selected, index, setSelected);
  };
  return (
    <>
      <ButtonGroup
        {...args}
        mode={args.mode}
        size="mini"
        onClick={(_event: any, index: any) => onClickHandle(_event, index)}
        selected={selected}
      >
        <Button>Mini</Button>
        <Button iconBefore="mode_edit">Mini</Button>
        <Button iconAfter="mode_edit">Mini</Button>
        <Button aria-hidden="true" iconBefore="mode_edit"></Button>
        <Button>Mini</Button>
        <Button>Mini</Button>
        <Button disabled>Mini</Button>
        <Button>Mini</Button>
      </ButtonGroup>

      <ButtonGroup
        {...args}
        mode={args.mode}
        size="compact"
        className="mt-m"
        onClick={(_event: any, index: any) => onClickHandle(_event, index)}
        selected={selected}
      >
        <Button>Compact</Button>
        <Button iconBefore="mode_edit">Compact</Button>
        <Button iconAfter="mode_edit">Compact</Button>
        <Button aria-hidden="true" iconBefore="mode_edit"></Button>
        <Button>Compact</Button>
        <Button>Compact</Button>
        <Button disabled>Compact</Button>
        <Button>Compact</Button>
      </ButtonGroup>

      <ButtonGroup
        {...args}
        mode={args.mode}
        className="mt-m"
        onClick={(_event: any, index: any) => onClickHandle(_event, index)}
        selected={selected}
      >
        <Button>Default</Button>
        <Button iconBefore="mode_edit">Default</Button>
        <Button iconAfter="mode_edit">Default</Button>
        <Button aria-hidden="true" iconBefore="mode_edit"></Button>
        <Button>Default</Button>
        <Button>Default</Button>
        <Button disabled>Default</Button>
        <Button>Default</Button>
      </ButtonGroup>

      <ButtonGroup
        {...args}
        aria-label="edit"
        mode={args.mode}
        size="large"
        className="mt-m"
        onClick={(_event: any, index: any) => onClickHandle(_event, index)}
        selected={selected}
      >
        <Button>Large</Button>
        <Button iconBefore="mode_edit">Large</Button>
        <Button iconAfter="mode_edit">Large</Button>
        <Button aria-hidden="true" iconBefore="mode_edit"></Button>
        <Button>Large</Button>
        <Button>Large</Button>
        <Button disabled>Large</Button>
        <Button>Large</Button>
      </ButtonGroup>
    </>
  );
};

export const Radio = (args: BGProps) => {
  const [selected, setSelected] = React.useState<any>([4]);

  const onClickHandle = (_event: MouseEvent, index: number) => {
    clickControl(args, selected, index, setSelected);
  };

  return (
    <ButtonGroup
      {...args}
      mode={args.mode}
      onClick={(_event: any, index: any) => onClickHandle(_event, index)}
      selected={selected}
    >
      <Button>Radio</Button>
      <Button iconBefore="mode_edit">Radio</Button>
      <Button iconAfter="mode_edit">Radio</Button>
      <Button aria-hidden="true" iconBefore="mode_edit"></Button>
      <Button>Radio</Button>
      <Button>Radio</Button>
      <Button disabled>Radio</Button>
      <Button>Radio</Button>
    </ButtonGroup>
  );
};

export const Checkbox = (args: BGProps) => {
  !args.mode && (args = { ...args, mode: 'checkbox' });

  const [selected, setSelected] = React.useState<any>([0]);

  const onClickHandle = (_event: MouseEvent, index: number) => {
    clickControl(args, selected, index, setSelected);
  };
  return (
    <ButtonGroup
      {...args}
      mode={args.mode}
      onClick={(_event: any, index: any) => onClickHandle(_event, index)}
      selected={selected}
    >
      <Button>Checkbox</Button>
      <Button iconBefore="mode_edit">Checkbox</Button>
      <Button iconAfter="mode_edit">Checkbox</Button>
      <Button iconBefore="mode_edit"></Button>
      <Button>Checkbox</Button>
      <Button>Checkbox</Button>
      <Button disabled>Checkbox</Button>
      <Button>Checkbox</Button>
    </ButtonGroup>
  );
};

export const Dropdown = (args: BGProps) => {
  const [selected, setSelected] = React.useState<any>([]);
  const onClickHandle = (_event: MouseEvent, index: number) => {
    clickControl(args, selected, index, setSelected);
  };
  const [css]: any = useStyletron();
  return (
    <>
      <ButtonGroup
        {...args}
        onClick={(_event: any, index: any) => onClickHandle(_event, index)}
        selected={selected}
        theme="primary"
      >
        <Button>Button</Button>
        <Button>Button</Button>
        <DropdownButton
          className={css({ marginLeft: '1px' })}
          buttongroupShape="last"
          onItemSelect={(item: any) => console.log(`${item} is selected in the dropdown`)}
          items={[
            { label: 'Item One', icon: 'create' },
            { label: 'Item Two', icon: 'search' },
            { label: 'Item Three', icon: 'home' },
            { label: 'Item Four', icon: 'create' },
          ]}
        >
          Select
        </DropdownButton>
      </ButtonGroup>
    </>
  );
};

export const DisableKeyboardSupport = (args: BGProps) => {
  return (
    <ButtonGroup {...args} disableKeyboardSupport>
      <Button iconBefore="mode_edit">Primary</Button>
      <Button iconAfter="mode_edit">Primary</Button>
      <Button aria-hidden="true" iconBefore="mode_edit"></Button>
    </ButtonGroup>
  );
};

export const Playground = (args: BGProps) => {
  const [selected, setSelected] = React.useState<any>([4]);

  const onClickHandle = (_event: MouseEvent, index: number) => {
    clickControl(args, selected, index, setSelected);
  };
  return (
    <ButtonGroup {...args} onClick={(_event: any, index: any) => onClickHandle(_event, index)} selected={selected}>
      <Button>Primary</Button>
      <Button iconBefore="mode_edit">Primary</Button>
      <Button iconAfter="mode_edit">Primary</Button>
      <Button iconBefore="mode_edit"></Button>
      <Button>Primary</Button>
      <Button>Primary</Button>
      <Button>Primary</Button>
      <StatefulTooltip content="Tooltip" showArrow>
        <span>
          <Button>Primary</Button>
        </span>
      </StatefulTooltip>
    </ButtonGroup>
  );
};

export const RefOverrides = () => {
  const myRef = React.createRef();
  const [value, setValue] = React.useState('');
  const [css, theme] = useStyletron();

  const f = function (k: any, v: any) {
    return k && v && typeof v !== 'number' ? '' + v : v;
  };

  return (
    <div>
      <>
        <ButtonGroup
          ref={myRef}
          overrides={{
            Root: {
              style: {
                columnGap: '10px',
              },
            },
          }}
        >
          <Button>Option 1</Button>
          <Button>Option 2</Button>
        </ButtonGroup>
      </>
      <div className="m-xl p-l border rounded">
        <Button className="mb-l" disabled>
          Press to get the REF
        </Button>
        <h4>Ref result</h4>
        <Textarea readOnly value={'NOT AVAILABLE'} className={`mb-l ${css({ minHeight: '200px' })}`}></Textarea>
        <h4>Override</h4>
        <Textarea
          readOnly
          className={css({ minHeight: '300px' })}
          value={JSON.stringify(
            {
              Root: {
                style: {
                  columnGap: '10px',
                },
              },
            },
            null,
            4
          )}
        ></Textarea>
      </div>
    </div>
  );
};

export const BaseComponent = (args: ButtonGroupProps) => {
  const [selected, setSelected] = React.useState<any>([]);
  const onClickHandle = (_event: React.MouseEvent<HTMLButtonElement, MouseEvent>, index: number) => {
    clickControl(args, selected, index, setSelected);
  };

  return (
    <>
      <BaseComponentButtonGroup
        onClick={(_event: any, index: any) => onClickHandle(_event, index)}
        selected={selected}
        {...args}
      >
        <Button>Primary</Button>
        <Button>Primary</Button>
        <Button>Primary</Button>
      </BaseComponentButtonGroup>
      <BaseComponentButtonGroup
        onClick={(_event: any, index: any) => onClickHandle(_event, index)}
        selected={selected}
        {...args}
      >
        <Button theme="secondary">Secondary</Button>
        <Button theme="secondary">Secondary</Button>
        <Button theme="secondary">Secondary</Button>
      </BaseComponentButtonGroup>
    </>
  );
};
