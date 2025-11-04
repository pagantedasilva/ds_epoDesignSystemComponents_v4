import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import React, { useEffect } from 'react';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { IDummyProps, ISmartProps } from '../types';
import { examplesJson } from './config/DocsConfig';
import { argTypes } from './config/argTypes';
import { Splitter, SplitterPanel } from '..';
import { Button } from '../../Button';

export default {
  title: 'Navigation/Splitter/Patterns',
  component: Splitter,
  argTypes,
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, {}, argTypes),
  },
};

const panelHelper = [
  ['Panel 1', 'This is the content of the first panel. Try resizing the panels by dragging the divider.'],
  ['Panel 2', 'This is the content of the second panel. Resize the panels to see the effect.'],
  ['Panel 3', 'This is the content of the third panel.'],
];

export const HidePanels = ({ layout = 'horizontal', ...props }: ISmartProps) => {
  const [isOpenFirst, setIsOpenFirst] = React.useState(true);
  const [isOpenLast, setIsOpenLast] = React.useState(true);

  useEffect(() => {
    const gutters = document.querySelectorAll('.p-splitter-gutter') as unknown as HTMLElement[];
    if (gutters.length) {
      gutters[0].style.display = !isOpenFirst ? 'none' : 'flex';
      gutters[gutters.length - 1].style.display = !isOpenLast ? 'none' : 'flex';
    }
  }, [isOpenFirst, isOpenLast]);

  return (
    <div className="p-m d-flex flex-column" style={{ height: '400px', width: '100%' }}>
      <div className="p-m" style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Button theme="toggle" onClick={() => setIsOpenFirst(!isOpenFirst)} isSelected={isOpenFirst}>
          Panel 1
        </Button>
        <Button theme="toggle" onClick={() => setIsOpenLast(!isOpenLast)} isSelected={isOpenLast}>
          Panel 3
        </Button>
      </div>
      <Splitter {...props} layout={layout} style={{ height: '100%' }} data-test={isOpenFirst}>
        {panelHelper.map(([header, text], index) => (
          <SplitterPanel
            key={header}
            className="p-m overflow-hidden"
            size={index === 1 ? 50 : 25}
            style={{ display: index === 1 ? 'block' : (index === 0 ? isOpenFirst : isOpenLast) ? 'block' : 'none' }}
          >
            <h3>{header}</h3>
            <p>{text}</p>
          </SplitterPanel>
        ))}
      </Splitter>
    </div>
  );
};

export const ControlResizing = ({ layout = 'horizontal', ...props }: ISmartProps) => {
  const [allowResize, setAllowResize] = React.useState(true);
  return (
    <div className="p-m d-flex flex-column" style={{ height: '400px', width: '100%' }}>
      <div className="p-m" style={{ display: 'flex', justifyContent: 'center' }}>
        <Button theme="toggle" onClick={() => setAllowResize(!allowResize)} isSelected={allowResize}>
          Allow Resizing
        </Button>
      </div>
      <Splitter {...props} layout={layout} style={{ height: '100%' }} allowResize={allowResize}>
        {panelHelper.map(([header, text], index) => (
          <SplitterPanel key={header} className="p-m overflow-hidden" size={index === 1 ? 50 : 25}>
            <h3>{header}</h3>
            <p>{text}</p>
          </SplitterPanel>
        ))}
      </Splitter>
    </div>
  );
};

export const WideGutter = ({ layout = 'horizontal' }: IDummyProps) => {
  return (
    <div className="p-m" style={{ height: '400px', width: '100%' }}>
      <Splitter
        style={{ height: '100%' }}
        layout={layout}
        pt={{
          gutter: {
            style: {
              ...(layout === 'horizontal' ? { width: '10px' } : { height: '10px' }),
            },
          },
        }}
      >
        <SplitterPanel>
          <div className="p-m overflow-auto h-100">
            <h3>Panel 1</h3>
            <p>This is the content of the first panel. Try resizing the panels by dragging the divider.</p>
          </div>
        </SplitterPanel>
        <SplitterPanel>
          <div className="p-m overflow-auto h-100">
            <h3>Panel 2</h3>
            <p>This is the content of the second panel. Resize the panels to see the effect.</p>
          </div>
        </SplitterPanel>
      </Splitter>
    </div>
  );
};

export const CustomKeyboardNavigation = ({ layout = 'horizontal' }: IDummyProps) => {
  const shiftArrowHandler = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;

    e.preventDefault();

    const panels = document.querySelectorAll<HTMLElement>('.p-splitter-panel');
    if (panels.length < 2) return;

    const [expandIdx, minimizeIdx] = e.key === 'ArrowRight' ? [0, 1] : [1, 0];

    panels[expandIdx].style.flexBasis = '100%';
    panels[minimizeIdx].style.flexBasis = '0%';
  };

  return (
    <div className="p-m" style={{ height: '400px', width: '100%' }}>
      <Splitter
        style={{ height: '100%' }}
        layout={layout}
        pt={{
          gutter: {
            onKeyDown: (e) => {
              if (e.shiftKey) {
                shiftArrowHandler(e);
              }
            },
          },
        }}
      >
        <SplitterPanel>
          <div className="p-m overflow-auto h-100">
            <h3>Panel 1</h3>
            <p>
              This is the content of the first panel. Press <strong>Shift + Right Arrow</strong> to expand this panel.
            </p>
          </div>
        </SplitterPanel>
        <SplitterPanel>
          <div className="p-m overflow-auto h-100">
            <h3>Panel 2</h3>
            <p>
              This is the content of the second panel. Press <strong>Shift + Left Arrow</strong> to expand this panel.
            </p>
          </div>
        </SplitterPanel>
      </Splitter>
    </div>
  );
};
