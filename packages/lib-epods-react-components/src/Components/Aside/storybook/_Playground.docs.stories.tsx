import React from 'react';
import { Aside, AsideProps } from '..';
import { Button } from '../../Button';
import { useStyletron } from '../../../Themes';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Product patterns/DFR/Aside',
  component: Aside,
  argTypes: argTypes,
  parameters: {
    experimental: true,
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({ ...args }: AsideProps) => {
  const [isOpen, setIsOpen] = React.useState(true);
  const [isPinned, setIsPinned] = React.useState(false);

  const handleKeyDownResize = (
    e: React.KeyboardEvent,
    {
      asideRef,
      pinnedSpaceRef,
      orientation,
      minimumOverlayWidth,
      maximumOverlayWidth,
    }: {
      asideRef: React.RefObject<HTMLDivElement>;
      pinnedSpaceRef: React.RefObject<HTMLDivElement>;
      orientation: 'left' | 'right';
      minimumOverlayWidth: number;
      maximumOverlayWidth: number;
    }
  ) => {
    if (!asideRef.current) return;

    const currentWidth = asideRef.current.offsetWidth;
    const maxWidth = maximumOverlayWidth;
    const minWidth = minimumOverlayWidth;
    let newWidth: string | number;

    const isRight = orientation === 'right';
    const increaseKey = isRight ? 'ArrowLeft' : 'ArrowRight';
    const decreaseKey = isRight ? 'ArrowRight' : 'ArrowLeft';

    if (e.key === increaseKey) {
      newWidth = Math.min(maxWidth, currentWidth + 50);
    } else if (e.key === decreaseKey) {
      newWidth = Math.max(minWidth, currentWidth - 50);
    } else {
      return;
    }

    e.preventDefault();
    asideRef.current.style.width = newWidth + 'px';

    if (pinnedSpaceRef.current && isPinned) {
      pinnedSpaceRef.current.style.width = newWidth + 'px';
    }
  };

  return (
    <>
      <div className="p-m1 d-flex gap-s2 flex-wrap">
        <Button theme="toggle" isSelected={isOpen} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? 'Close' : 'Open'} Aside
        </Button>
        <Button theme="toggle" isSelected={isPinned} onClick={() => setIsPinned(!isPinned)}>
          {isPinned ? 'Unpin' : 'Pin'} Aside
        </Button>
      </div>
      <div className="bg-canvas d-flex overflow-hidden" style={{ height: '600px' }}>
        <div
          className='bg h-100' >
          <Aside
            {...args}
            orientation="left"
            expanded={isOpen}
            pinned={isPinned}
            onClose={() => setIsOpen(false)}
            onPinModeChanged={({ isPinned }) => {
              console.log(`Aside - pin state changed to ${isPinned}`);
              setIsPinned(isPinned);
            }}
            onSizeChanged={({ selectedIndex }) =>
              console.log(`Aside - selected size index changed at ${selectedIndex}`)
            }
            onWidthChanged={(width) => console.log(`Aside - width changed to ${width}px`)}
            onKeyDownResize={handleKeyDownResize}
            containerSizes={[300, 500, 700]}
            defaultSizeIndex={args.defaultSizeIndex}
            closeable
            pinable
            minimumOverlayWidth={args.minimumOverlayWidth}
            maximumOverlayWidth={args.maximumOverlayWidth}
          >
            <div className='p-m1'>
              <h3>Playground Lite</h3>
              <p>
                This story demonstrates all Aside features: drag resize, keyboard resize (arrow keys), size buttons
                (S/M/L), pin mode, and open/close.
              </p>
              <ul>
                <li>Drag the slider to resize</li>
                <li>Use arrow keys (←/→) to resize</li>
                <li>Click S/M/L for preset sizes</li>
                <li>Pin to reserve space when closed</li>
              </ul>
            </div>
          </Aside>
        </div>
        <div className="d-flex border border-light border-left-0" style={{ flex: '1' }}>
          <div className={`p-m m-m bg border border-light rounded`}>
            <h4>Main Content</h4>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
              ea commodo consequat.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export const AsideVersion = ({ defaultIsExpanded = true, ...args }: AsideProps) => {
  const [isOpen, setIsOpen] = React.useState(defaultIsExpanded);

  return (
    <>
      <Button
        theme={'toggle'}
        isSelected={isOpen}
        onClick={() => {
          setIsOpen(!isOpen);
        }}
      >
        Show TOC
      </Button>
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
          <Aside
            expanded={isOpen}
            onClose={() => setIsOpen(false)}
            pinMode={{ default: false }}
            containerSizes={[500, 800, 1200]}
            closeable
            pinable
            minimumOverlayWidth={450}
            onSizeChanged={({ selectedIndex }) =>
              console.log(`Aside - selected size index changed at ${selectedIndex}`)
            }
            onPinModeChanged={({ isPinned }) => console.log(`Aside - pin state changed to ${isPinned}`)}
            defaultSizeIndex={-1}
            onWidthChanged={(width) => console.log(`Aside - width of component is changed at ${width}px`)}
          >
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
              ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
              fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
              mollit anim id est laborum.
            </p>
          </Aside>
        </div>
        <div className={css({ display: 'flex', flex: '1' }) + ' border border-light border-left-0 '}>
          <div className={`p-m m-m bg border border-light rounded`}>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
              ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
              fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
              mollit anim id est laborum.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export const BothSides = (args: AsideProps) => {

  const [leftOpen, setLeftOpen] = React.useState(true);
  const [leftPinned, setLeftPinned] = React.useState(false);

  const [rightOpen, setRightOpen] = React.useState(true);
  const [rightPinned, setRightPinned] = React.useState(false);

  const handleKeyDownResize = (
    e: React.KeyboardEvent,
    {
      asideRef,
      pinnedSpaceRef,
      orientation,
      minimumOverlayWidth,
      maximumOverlayWidth,
    }: {
      asideRef: React.RefObject<HTMLDivElement>;
      pinnedSpaceRef: React.RefObject<HTMLDivElement>;
      orientation: 'left' | 'right';
      minimumOverlayWidth: number;
      maximumOverlayWidth: number;
    },
    isPinned: boolean
  ) => {
    if (!asideRef.current) return;

    const currentWidth = asideRef.current.offsetWidth;
    const maxWidth = maximumOverlayWidth;
    const minWidth = minimumOverlayWidth;
    let newWidth;

    const isRight = orientation === 'right';
    const increaseKey = isRight ? 'ArrowLeft' : 'ArrowRight';
    const decreaseKey = isRight ? 'ArrowRight' : 'ArrowLeft';

    if (e.key === increaseKey) {
      newWidth = Math.min(maxWidth, currentWidth + 50);
    } else if (e.key === decreaseKey) {
      newWidth = Math.max(minWidth, currentWidth - 50);
    } else {
      return;
    }

    e.preventDefault();
    asideRef.current.style.width = newWidth + 'px';

    if (pinnedSpaceRef.current && isPinned) {
      pinnedSpaceRef.current.style.width = newWidth + 'px';
    }
  };

  return (
    <>
      <div className="p-m1 d-flex gap-s2 flex-wrap">
        <div className="d-flex gap-s2 align-items-center">
          <strong>Left Aside:</strong>
          <Button theme="toggle" isSelected={leftOpen} onClick={() => setLeftOpen(!leftOpen)}>
            Toggle: {leftOpen ? 'Open' : 'Closed'}
          </Button>
          <Button theme="toggle" isSelected={leftPinned} onClick={() => setLeftPinned(!leftPinned)}>
            Pin: {leftPinned ? 'Pinned' : 'Unpinned'}
          </Button>
        </div>
        <div className="d-flex gap-s2 align-items-center">
          <strong>Right Aside:</strong>
          <Button theme="toggle" isSelected={rightOpen} onClick={() => setRightOpen(!rightOpen)}>
            Toggle: {rightOpen ? 'Open' : 'Closed'}
          </Button>
          <Button theme="toggle" isSelected={rightPinned} onClick={() => setRightPinned(!rightPinned)}>
            Pin: {rightPinned ? 'Pinned' : 'Unpinned'}
          </Button>
        </div>
      </div>
      <div className='bg-canvas d-flex overflow-hidden position-relative' style={{ height: '600px' }} >
        {/* Left Aside */}
        <Aside
          orientation="left"
          expanded={leftOpen}
          pinned={leftPinned}
          onPinModeChanged={({ isPinned }) => setLeftPinned(isPinned)}
          onClose={() => setLeftOpen(false)}
          containerSizes={[200, 400, 800]}
          closeable
          pinable
          minimumOverlayWidth={args.minimumOverlayWidth}
          maximumOverlayWidth={args.maximumOverlayWidth}
          defaultSizeIndex={args.defaultSizeIndex}
          onKeyDownResize={(e, refs) => handleKeyDownResize(e, refs, leftPinned)}
        >
          <div className='p-m1'>
            <h3>Left Sidebar</h3>
            <p>
              This is the left aside panel. It can be independently controlled with its own open/close and pin states.
            </p>
            <ul>
              <li>Navigation Item 1</li>
              <li>Navigation Item 2</li>
              <li>Navigation Item 3</li>
            </ul>
          </div>
        </Aside>

        {/* Main Content Area */}
        <div
          className='p-m1 overflow-auto' style={{ flex: '1' }} >
          <div className={`p-m m-m bg border border-light rounded`}>
            <h2>Main Content</h2>
            <p>
              This demonstrates both left and right Asides on the same page using the orientation prop directly on each
              Aside component, without requiring AsideContainer wrappers.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
              ea commodo consequat.
            </p>
            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
              laborum.
            </p>
          </div>
        </div>

        {/* Right Aside */}
        <Aside
          orientation="right"
          expanded={rightOpen}
          pinned={rightPinned}
          onPinModeChanged={({ isPinned }) => setRightPinned(isPinned)}
          onClose={() => setRightOpen(false)}
          containerSizes={[200, 400, 800]}
          closeable
          pinable
          minimumOverlayWidth={args.minimumOverlayWidth}
          maximumOverlayWidth={args.maximumOverlayWidth}
          defaultSizeIndex={args.defaultSizeIndex}
          onKeyDownResize={(e, refs) => handleKeyDownResize(e, refs, rightPinned)}
        >
          <div className='p-m1' >
            <h3>Right Sidebar</h3>
            <p>This is the right aside panel. It operates independently from the left aside with its own state.</p>
            <ul>
              <li>Property 1</li>
              <li>Property 2</li>
              <li>Property 3</li>
            </ul>
          </div>
        </Aside>
      </div>
    </>
  );
};
