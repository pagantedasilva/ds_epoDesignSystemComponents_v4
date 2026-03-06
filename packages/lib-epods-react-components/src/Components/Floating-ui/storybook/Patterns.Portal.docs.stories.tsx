import { Icon, FormControl, Input, Button } from '../..';
import { FloatingDropdownMenu } from '..';
import React, { useState } from 'react';
import { DecorativeDrawer, generateTagDrawerItems } from './utils/StorybookUtils';

export default {
  title: 'Experimental/FloatingUI/Patterns/Portal',
  component: FloatingDropdownMenu,
};

const Item = () => {
  const [value, setValue] = useState('Default');

  return (
    <div
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      <div>
        <div>
          <Icon icon="drawers_outline" />
          <div>Edit drawer label</div>
        </div>
        <div>Changes apply to this drawer</div>
        <FormControl
          caption="Optional help text"
          positive={true}
          disabled={false}
          warning={false}
          label={
            <>
              Input example <span className="regular">(optional)</span>
            </>
          }
        >
          <div className="d-flex flex-column gap-s">
            <Input
              tabIndex={0}
              name="name"
              id="id-input"
              data-test="test"
              value={value}
              aria-label="Real label"
              warning={false}
              disabled={false}
              onChange={(e: any) => {
                setValue(e.target.value);
              }}
            />
            <Input
              tabIndex={0}
              name="name"
              id="id-input"
              data-test="test"
              value={value}
              aria-label="Real label"
              warning={false}
              disabled={false}
              onChange={(e: any) => {
                setValue(e.target.value);
              }}
            />
            <div className="d-flex gap-s">
              <Button aria-label="Edit">Save</Button>
              <Button aria-label="Edit">Cancel</Button>
            </div>
          </div>
        </FormControl>
      </div>
    </div>
  );
};

export const PortalRendering = () => {
  return (
    <div className="d-flex flex-row gap-l justify-content-center">
      <div className="d-flex align-items-center justify-content-center flex-column">
        <h4>Portal is enabled (default behavior)</h4>
        <DecorativeDrawer>
          <FloatingDropdownMenu
            items={generateTagDrawerItems(<Item />)}
            buttonComponent={<Button iconBefore="more_vert" aria-label="Edit" theme="tertiary-phantom" />}
            onClick={(selectedItem) => {
              console.log('selectedItem', selectedItem);
            }}
          />
        </DecorativeDrawer>
      </div>
      <div className="d-flex align-items-center justify-content-center flex-column">
        <h4>Portal is disabled</h4>
        <DecorativeDrawer>
          <FloatingDropdownMenu
            renderInPortal={false}
            items={generateTagDrawerItems(<Item />)}
            buttonComponent={<Button iconBefore="more_vert" aria-label="Edit" theme="tertiary-phantom" />}
            onClick={(selectedItem) => {
              console.log('selectedItem', selectedItem);
            }}
          />
        </DecorativeDrawer>
      </div>
    </div>
  );
};

export const CustomPortalRoot = () => {
  const customRoot = React.useRef<HTMLDivElement>(null);
  return (
    <div className="d-flex flex-row gap-l justify-content-center">
      <div className="d-flex align-items-center justify-content-center flex-column">
        <h4>Default portal root</h4>
        <DecorativeDrawer>
          <FloatingDropdownMenu
            items={generateTagDrawerItems(<Item />)}
            buttonComponent={<Button iconBefore="more_vert" aria-label="Edit" theme="tertiary-phantom" />}
            onClick={(selectedItem) => {
              console.log('selectedItem', selectedItem);
            }}
          />
        </DecorativeDrawer>
      </div>
      <div className="d-flex align-items-center justify-content-center flex-column">
        <h4>Custom portal root</h4>
        <DecorativeDrawer>
          <FloatingDropdownMenu
            portalRoot={customRoot}
            items={generateTagDrawerItems(<Item />)}
            buttonComponent={<Button iconBefore="more_vert" aria-label="Edit" theme="tertiary-phantom" />}
            onClick={(selectedItem) => {
              console.log('selectedItem', selectedItem);
            }}
          />
        </DecorativeDrawer>
      </div>
      <div
        ref={customRoot}
        className="position-absolute overflow-hidden"
        style={{
          top: '10px',
          right: '10px',
          height: '500px',
          width: '300px',
          border: '1px solid var(--epods--color-border)',
        }}
      >
        Custom portal root
      </div>
    </div>
  );
};
