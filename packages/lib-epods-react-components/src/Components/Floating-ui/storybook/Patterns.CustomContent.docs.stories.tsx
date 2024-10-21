import React from 'react';
import { useCallback, useState } from 'react';
import { FloatingDropdownMenu } from '../Components/FloatingDropdownMenu';
import { useStyletron } from 'styletron-react';
import FocusLock, { useFocusScope } from 'react-focus-lock';
import { Button, FormControl, Icon, Input } from '../..';

export default {
  title: 'Experimental/FloatingUI/Patterns',
  component: FloatingDropdownMenu,
  argTypes: {
    items: { table: { category: 'Content' } },
    buttonComponent: { table: { category: 'Content' } },
    onClick: { table: { category: 'Events' }, action: 'onClick' },
  },
  parameters: {
    docs: {
      source: {
        type: 'code',
      },
      description: {
        component: '',
      },
    },
  },
};

export const CustomContent = () => {
  const [css] = useStyletron();

  const ItemWithUseEffect = () => {
    React.useEffect(() => {
      setTimeout(() => {
        inputRef.current?.focus()
      }, 1)
    }, [])

    const inputRef = React.useRef<HTMLInputElement | null>(null);
    const [value, setValue] = useState('Default');

    return (
      <div >
        <div onMouseDown={() => console.log("test")}>
          <div>
            <Icon icon='drawers_outline' />
            <div>Edit drawer label</div>
          </div>
          <div>Changes apply to this drawer</div>
          <FormControl
            caption="Optional help text"
            error={() => console.log("error")}
            positive={true}
            disabled={false}
            warning={false}
            size={'default'}
            label={
              <>
                Input example <span className="regular">(optional)</span>
              </>
            }
          >
            <Input
              ref={inputRef}
              tabIndex={0}
              name="name"
              id="id-input"
              data-test="test"
              value={value}
              size={'default'}
              aria-label="Real label"
              warning={false}
              disabled={false}
              onChange={(e: any) => {
                setValue(e.target.value);
                console.log(inputRef);
              }}
            />
          </FormControl>
        </div>
      </div>
    );
  }

  const ItemWithFocusLock = () => {

    React.useEffect(() => {
      setTimeout(() => {
        inputRef.current?.focus()
      }, 1100)
    }, [])

    const inputRef = React.useRef<HTMLInputElement | null>(null);
    const [value, setValue] = useState('Default');

    return (
      <FocusLock returnFocus>
        <div onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
        }}>
          <div onMouseDown={() => console.log("test")}>
            <div>
              <Icon icon='drawers_outline' />
              <div>Edit drawer label</div>
            </div>
            <div>Changes apply to this drawer</div>
            <FormControl
              caption="Optional help text"
              error={() => console.log("error")}
              positive={true}
              disabled={false}
              warning={false}
              size={'default'}
              label={
                <>
                  Input example <span className="regular">(optional)</span>
                </>
              }
            >
              <Input
                ref={inputRef}
                tabIndex={0}
                name="name"
                id="id-input"
                data-test="test"
                value={value}
                size={'default'}
                aria-label="Real label"
                warning={false}
                disabled={false}
                onChange={(e: any) => {
                  setValue(e.target.value);
                  console.log(inputRef);
                }}
              />
            </FormControl>
          </div>
        </div>
      </FocusLock>
    );
  };

  return (
    <div className={css({ display: 'flex', flexDirection: 'row', gap: '4px' })}>
      <div className={css({ maxWidth: "300px", height: "180px", display: "flex", flexDirection: "column", justifyContent: "space-between" })}>
        <h4>Setting the focus via react-focus-lock (Current implementation in Ansera)</h4>
        <p></p>
        <DecorativeDrawer>
          <FloatingDropdownMenu
            items={generateItems(<ItemWithFocusLock />)}
            buttonComponent={
              <Button iconBefore="more_vert" size="default" aria-label="Edit" theme='tertiary-phantom' />
            }
            onClick={(selectedItem) => {
              alert('element Clicked');
              console.log('selectedItem?.item.actionId', selectedItem?.item.actionId);
            }}
          />
        </DecorativeDrawer>
      </div>
      <div className={css({ maxWidth: "300px", height: "180px", display: "flex", flexDirection: "column", justifyContent: "space-between" })}>
        <h4>Setting the focus programatically via useEffect</h4>
        <DecorativeDrawer>
          <FloatingDropdownMenu
            items={generateItems(<ItemWithUseEffect />)}
            buttonComponent={
              <Button iconBefore="more_vert" size="default" aria-label="Edit" theme='tertiary-phantom' />
            }
            onClick={(selectedItem) => {
              alert('element Clicked');
              console.log('selectedItem?.item.actionId', selectedItem?.item.actionId);
            }}
          />
        </DecorativeDrawer>
      </div>
    </div>
  );
};

const DecorativeDrawer = (props) => {
  const { children } = props
  const [css] = useStyletron();

  return (
    <div className={css({
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      border: '1px solid grey;',
      borderRadius: '6px',
      gap: "2px",
      padding: "2px",
      width: "fit-content"
    })}>
      <Button iconBefore="tag" size="default" aria-label="Edit" theme='tertiary-phantom' />
      <div>Tag drawer name</div>
      <Button iconBefore="add" size="default" aria-label="Edit" theme='tertiary-phantom' />
      <Button iconBefore="open_panel" size="default" aria-label="Edit" theme='tertiary-phantom' />
      <>
        {children}
      </>
    </div>
  )
}


const generateItems = (inputItem) => [
  {
    label: `Add document`,
    id: 'AddDocument',
    icon: 'add',
    disabled: false,
  },
  {
    label: `Remove from drawer`,
    id: 'RemoveFromDrawer',
    icon: 'remove_circle_outline',
    disabled: true,
  },
  {
    label: `Open list of documents`,
    id: 'OpenListOfDocuments',
    icon: 'close_panel',
  },
  { separator: true },
  { label: 'Show as results', id: 'ShowAsResult' },
  { label: 'Open in W view', id: 'OpenInWView' },
  {
    label: 'Combi',
    id: 'Combi',
    subList: [
      { label: 'Combi (Doc.)', id: 'COMBI_DOCUMENT' },
      { label: 'Combi (Family)', id: 'COMBI_FAMILY' },
      { label: 'Combi (Ex.Fam.)', id: 'COMBI_EXTENDED_FAMILY' },
    ],
  },
  { separator: true },
  { label: 'Import X-File', id: 'ImportXFile' },
  { label: 'Export as X-File', id: 'ExportAsXFile' },
  { separator: true },
  {
    label: 'Edit drawer label',
    id: 'EditDrawerLabel',
    subList: [
      {
        label: inputItem,
        id: 'EditDrawerLabelSubMenu',
        noHover: true,
      },
    ],
  },
  { label: 'Empty drawer', id: 'EmptyDrawer' },
  { label: 'Remove drawer', id: 'RemoveDrawer' },
  { separator: true },
  {
    label: 'Edit tag',
    id: 'EditTag',
    subList: [
      {
        label: inputItem,
        id: 'EditTagSubMenu',
        noHover: true,
      },
    ],
  },
]
