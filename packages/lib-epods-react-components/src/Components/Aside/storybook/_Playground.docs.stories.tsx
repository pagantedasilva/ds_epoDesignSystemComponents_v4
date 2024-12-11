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
  const [css] = useStyletron();
  const [isOpen, setIsOpen] = React.useState(true);

  return (
    <>
      <Button
        theme={'toggle'}
        onClick={() => {
          setIsOpen(!isOpen);
        }}
      >
        Open slidding container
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
            {...args}
            defaultIsExpanded={!isOpen}
            onClose={() => setIsOpen(!isOpen)}
            pinMode={{ default: false }}
            containerSizes={[500, 800, 1200]}
            closeable
            pinable
            onSizeChanged={(event: any, index: Number) =>
              console.log(`Aside - selected size index changed at ${index}`)
            }
            onPinModeChanged={(event: any, isPinned: boolean) =>
              console.log(`Aside - pin state changed to ${isPinned}`)
            }
            defaultSizeIndex={-1}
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
