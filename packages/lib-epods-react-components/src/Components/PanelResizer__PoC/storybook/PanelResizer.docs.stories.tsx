import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import React, { useState, useMemo } from 'react';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import PanelResizerContainer from '../component/PanelResizer/PanelResizer_PoC';
import { useStyletron } from 'baseui';
import { Slider, SliderProps } from '../../Slider';
import { Toggle } from '../../Toggle';
import { Button } from '../../Button';

export default {
  title: 'Experimental/PanelResizer__PoC',
  component: PanelResizerContainer,
  argTypes: {
    activeItemId: { description: 'Item identifier of active tab.' },
    dropdownOptions: { description: 'JSON to configure the actions of each tab.' },
    contextMenuOptions: { description: 'JSON to configure the actions of each tab.' },
    allowCreate: { description: 'Flag to show or hide the create new tab button.' },
    allowEdit: { description: 'Flag to allow tab name changes.' },
    allowDnd: { description: 'Flag to allow tab order changes.' },
    items: { description: 'JSON to configure the tabs.' },
    createTab: {
      description:
        "This method is called when 'New Tab' button is pressed. It should update 'items' property with the new tab.",
    },
    activateTab: {
      description: "This method is called when user activates a different tab. It should update the 'activeItemId'.",
    },
    swapTabs: {
      description:
        "This method is called when user changes the tabs order. It should update 'items' property with the new order.",
    },
    onDropdownAction: {
      description:
        'This method is called when user performs an action in a tab. It receives as argument the action itself and the tab identifier.',
    },
    size: {
      description: 'Defines the size of the component based on a list of presets',
      table: {
        category: 'Theme and layout',
        type: {
          summary: '"mini" | "compact" | "default"',
        },
        defaultValue: {
          summary: 'default',
        },
      },
      control: {
        type: 'select',
        options: ['mini', 'compact', 'default'],
      },
    },
    phantomTabs: { description: 'Allows to select between the default solid tabs or phantom styled tabs' },
    contextMenuOnlyOnActive: { description: 'Disables the right click context menu on non active tabs.' },
    truncateText: { description: 'Limits the text size to 150px and truncates it on overflow.' },
    showOptions: {
      description: 'Set the display property of the handle dropdown button.',
    },
  },
  args: {
    activeItemId: '1',
    allowCreate: true,
    allowEdit: true,
    allowDnd: true,
    items: [
      {
        id: '0',
        name: 'D',
      },
      {
        id: '1',
        name: 'Drawer name',
      },
    ],
    size: 'default',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, {}),
  },
};

const generateRandomData = (count) => {
  const data: any[] = [];
  const SINGLE_CHAR_PROBABILITY = 0.3;
  const MAX_CHARACTER_LENGTH = 35;
  for (let i = 0; i < count; i++) {
    const id = i.toString();
    let name = '';
    const probability = Math.random();
    if (probability <= SINGLE_CHAR_PROBABILITY) {
      name = 'x';
    } else {
      const nameLength = Math.floor(Math.random() * MAX_CHARACTER_LENGTH) + 1;
      for (let j = 0; j < nameLength; j++) {
        name += 'x';
      }
    }
    data.push({ id, name });
  }
  return data;
};

const MAX_ITEMS = 200;
const INITIAL_ITEMS = 20;

export const PlaygroundLite = (args: any) => {
  const [css] = useStyletron();

  const [numberOfItems, setNumberOfItems] = useState([INITIAL_ITEMS]);

  const randomData = useMemo(() => generateRandomData(MAX_ITEMS), []);

  return (
    <div
      className={css({
        height: '95vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
      })}
    >
      {/* Controls */}
      <div className={css({ maxWidth: '500px', justifyContent: 'center' })}>
        {/*Notes */}
        <h2>Known bugs and improvements</h2>
        <del>
          <h3>01 Bug: Not changing breakpoint when increasing the available space </h3>
          <p>
            Sometimes when increasing the height of the panel, there is available space for a wider breakpoint, however,
            it is not detecting it.
          </p>
        </del>
        <h3>02 Improvement: Text resizing algorithm on each breakpoint</h3>
        <p>
          The <b>text resizing algorithm</b> is only triggering on breakpoint 1 {`(01 text resizing)`} however, it will
          be nice to trigger it on each breakpoint so there are no empty rows between breakpoints
        </p>

        <p>This will have a performance drawback anyway</p>
        {/*End of notes */}

        <h2>Number of items</h2>
        <div className={css({ display: 'flex' })}>
          <Button
            className={css({ width: '200px' })}
            theme="primary"
            onClick={() => setNumberOfItems((prevValue) => [prevValue[0] - 1])}
          >
            - Drawer
          </Button>
          <Slider
            {...args}
            value={numberOfItems}
            onChange={({ value }) => value && setNumberOfItems(value)}
            onFinalChange={({ value }) => setNumberOfItems(value)}
            min={0}
            max={MAX_ITEMS}
            step={1}
          />
          <Button
            className={css({ width: '300px' })}
            theme="primary"
            onClick={() => setNumberOfItems((prevValue) => [prevValue[0] + 1])}
          >
            + Drawer
          </Button>
        </div>
      </div>
      {/* End of controls */}

      <div className={css({ display: 'flex', width: '100%', alignItems: 'start' })}>
        <PanelResizerContainer items={randomData.slice(0, numberOfItems[0])} />
      </div>
    </div>
  );
};
