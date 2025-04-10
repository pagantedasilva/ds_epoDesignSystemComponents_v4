import { Primary } from '@storybook/addon-docs';
import React, { SyntheticEvent } from 'react';
import { Splitter, SplitterPanel } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { IDummyProps } from '../types';

export default {
  title: 'Navigation/Splitter/Splitter Gutter',
  component: Splitter,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

export const DoubleClick = () => {
  const doubleClickHandler = (e: SyntheticEvent) => {
    e.preventDefault();

    const splitterPanels = Array.from(document.querySelectorAll('.p-splitter-panel')) as HTMLElement[];

    if (splitterPanels.length === 0) return;

    const smallerPanelIndex = splitterPanels.reduceRight((smallestIndex, panel, index) => {
      return panel.offsetWidth < splitterPanels[smallestIndex]?.offsetWidth ? index : smallestIndex;
    }, 0);

    splitterPanels.forEach((panel, index) => {
      if (index === smallerPanelIndex) {
        panel.style.flexBasis = '100%';
      } else {
        panel.style.flexBasis = '0%';
      }
    });
  };

  return (
    <div className="p-m" style={{ height: '400px', width: '100%' }}>
      <Splitter style={{ height: '100%' }} layout="horizontal" onGutterDoubleClick={doubleClickHandler}>
        <SplitterPanel>
          <div className="p-m overflow-auto h-100">
            <h3>Panel 1</h3>
            <p>
              Double-clicking the splitter gutter will maximize the <b>smaller</b> of the two panels.
            </p>
          </div>
        </SplitterPanel>
        <SplitterPanel>
          <div className="p-m overflow-auto h-100">
            <h3>Panel 2</h3>
            <p>
              Double-clicking the splitter gutter will maximize the <b>smaller</b> of the two panels.
            </p>
          </div>
        </SplitterPanel>
      </Splitter>
    </div>
  );
};
