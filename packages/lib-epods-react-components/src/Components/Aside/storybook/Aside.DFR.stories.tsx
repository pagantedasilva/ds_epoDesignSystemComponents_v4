import React from 'react';
import { Aside, AsideProps } from '..';
import { Button } from '../../Button';
import { useStyletron } from '../../../Themes';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';

export default {
  title: 'Drupal/Navigation/Aside/DFR',
  component: Aside,
  argTypes: {
    defaultIsOpen: { table: { category: 'Theme and layout' }, defaultValue: true },
    pinable: { table: { category: 'Theme and layout' }, defaultValue: true },
    pinMode: { table: { category: 'Theme and layout' }, defaultValue: false },
    closeable: { table: { category: 'Theme and layout' }, defaultValue: false },
    headerStyle: { table: { disable: true } },
    bodyStyle: { table: { disable: true } },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      /* source: {
				type: 'code',
				code: ``,
			}, */
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
  },
};

export const AsideVersion = ({ defaultIsExpanded = true, ...args }: AsideProps) => {
  const [css] = useStyletron();
  const [isOpen, setIsOpen] = React.useState(defaultIsExpanded);

  return (
    <>
      <Button
        theme={'toggle'}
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
            defaultIsExpanded={!isOpen}
            onClose={() => setIsOpen(!isOpen)}
            pinMode={{ default: false }}
            containerSizes={[500, 800, 1200]}
            closeable
            pinable
            minimumOverlayWidth={450}
            onSizeChanged={(event: any, index: Number) =>
              console.log(`Aside - selected size index changed at ${index}`)
            }
            onPinModeChanged={(event: any, isPinned: boolean) =>
              console.log(`Aside - pin state changed to ${isPinned}`)
            }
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
