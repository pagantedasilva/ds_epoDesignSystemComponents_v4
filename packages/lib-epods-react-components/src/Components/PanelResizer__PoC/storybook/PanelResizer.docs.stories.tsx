import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs';
import React, { useState, useMemo } from 'react';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import PanelResizerContainer from '../../../../../lib-epods-product-patterns/src/Components/PanelResizer__PoC/component/PanelResizer/PanelResizer_PoC';
import { useStyletron } from 'baseui';
import { Slider, SliderProps } from '../../Slider';
import { Toggle } from '../../Toggle';
import { Button } from '../../Button';

export default {
  title: 'Product patterns/Ansera/Drawers',
  component: PanelResizerContainer,
  argTypes: {},
  args: {},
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
        <h3>Improvement: Text resizing algorithm on each breakpoint</h3>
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
            iconBefore="remove"
          >
            Drawer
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
            iconBefore="add"
            onClick={() => setNumberOfItems((prevValue) => [prevValue[0] + 1])}
          >
            Drawer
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
