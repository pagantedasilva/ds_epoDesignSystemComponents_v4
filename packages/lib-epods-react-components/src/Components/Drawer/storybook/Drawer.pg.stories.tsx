import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs';
import React, { useState } from 'react';
import { Drawer, DrawerProps } from '..';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Button } from '../../Button';

import { ArrowBack } from '@epo/epods-svg-icons/lib/Icons/ArrowBack';
import { ArrowDownward } from '@epo/epods-svg-icons/lib/Icons/ArrowDownward';
import { ArrowForward } from '@epo/epods-svg-icons/lib/Icons/ArrowForward';
import { ArrowUpward } from '@epo/epods-svg-icons/lib/Icons/ArrowUpward';

export default {
  title: 'Drupal/Overlays/Drawer',
  component: Drawer,
  argTypes: {
    isOpen: {
      table: { disable: true },
    },
    anchor: {
      table: { disable: true },
    },
    closeable: {
      description: 'If true, adds a close drawer icon button',
      table: {
        category: 'Content',
        type: {
          summary: 'Boolean',
        },
      },
      control: { type: 'boolean' },
      defaultValue: true,
    },
    size: {
      description: 'Defines the size of the component',
      table: {
        category: 'Control',
        type: {
          summary: 'Boolean',
        },
      },
      control: { type: 'select', options: ['default', 'full', 'auto'] },
      defaultValue: 'auto',
    },
    offset: {
      description: 'Adds a margin on the top, for the content and the close button',
      table: { category: 'Control' },
      name: (
        <>
          {'offset'} <small style={{ color: '#666' }}>{'(e.g.: 50px)'}</small>
        </>
      ),
      control: { type: 'text' },
      defaultValue: '50px',
    },
    showBackdrop: {
      description: 'Whether the backdrop should be shown or not',
      table: {
        table: { category: 'Control' },
        type: {
          summary: 'Boolean',
        },
      },
      control: { type: 'boolean' },
      defaultValue: true,
    },
    zIndex: { table: { disable: true } },
    children: { table: { disable: true } },
    maintitle: {
      description: 'Title on top of the drawer',
      table: {
        category: 'Content',
        type: {
          summary: 'ReactNode',
        },
      },
      control: { type: 'object' },
    },
    subtitle: {
      description: 'Subtitle on top of the drawer',
      table: {
        category: 'Content',
        type: {
          summary: 'ReactNode',
        },
      },
      control: { type: 'object' },
    },
    onBackdropClick: { table: { disable: true } },
    onClose: { table: { disable: true } },
    onEscapeKeyDown: { table: { disable: true } },
    noLateralMargins: { table: { disable: true } },
    // -----------------------------------
    id: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    name: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    'input-props': { table: { disable: true } },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>
            {`
						table.docblock-argstable {
							position: relative;
							z-index: 1;
							box-shadow: 0 100px 0px 130px white;
						}
						.docblock-argstable-head {
							background: white;
						}
						${playgroundStyles}`}
          </style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
      source: {
        type: 'code',
        code: `<div className="p-m" style={{ height: '400px', zIndex: 2 }}>
				<Button
					aria-label="anchor top"
					className="m-s"
					onClick={() => {
						setOpenDrawer1(true);
					}}
					startEnhancer={<ArrowUpward size="small" />}
				>From top</Button>
				<Button
					aria-label="anchor left"
					className="m-s"
					onClick={() => {
						setOpenDrawer2(true);
					}}
					startEnhancer={<ArrowBack size="small" />}
				>From left</Button>
				<Button
					aria-label="anchor right"
					className="m-s"
					onClick={() => {
						setOpenDrawer3(true);
					}}
					startEnhancer={<ArrowForward size="small" />}
				>From right</Button>
				<Button
					aria-label="anchor bottom"
					className="m-s"
					onClick={() => {
						setOpenDrawer4(true);
					}}
					startEnhancer={<ArrowDownward size="small" />}
				>From bottom</Button>
				<Drawer
					{...args}
					mountNode={spanRef.current}
					maintitle={maintitle}
					subtitle={subtitle}
					showBackdrop={showBackdrop}
					anchor="top"
					isOpen={openDrawer1}
					onClose={() => {
						setOpenDrawer1(false);
					}}
				>
					<PlaceholderComponent />
					<Button className="m-m" onClick={() => {
						setOpenDrawer1(false);
					}}>Got it</Button>
				</Drawer>
				<Drawer
					{...args}
					mountNode={spanRef.current}
					maintitle={maintitle}
					subtitle={subtitle}
					showBackdrop={showBackdrop}
					anchor="left"
					isOpen={openDrawer2}
					onClose={() => {
						setOpenDrawer2(false);
					}}
				>
					<PlaceholderComponent />
					<Button className="m-m" onClick={() => {
						setOpenDrawer2(false);
					}}>Got it</Button>
				</Drawer>
				<Drawer
					{...args}
					mountNode={spanRef.current}
					maintitle={maintitle}
					subtitle={subtitle}
					showBackdrop={showBackdrop}
					anchor="right"
					isOpen={openDrawer3}
					onClose={() => {
						setOpenDrawer3(false);
					}}
				>
					<PlaceholderComponent />
					<Button className="m-m" onClick={() => {
						setOpenDrawer3(false);
					}}>Got it</Button>
				</Drawer>
				<Drawer
					{...args}
					mountNode={spanRef.current}
					maintitle={maintitle}
					subtitle={subtitle}
					showBackdrop={showBackdrop}
					anchor="bottom"
					isOpen={openDrawer4}
					onClose={() => {
						setOpenDrawer4(false);
					}}
				>
					<PlaceholderComponent />
					<Button className="m-m" onClick={() => {
						setOpenDrawer4(false);
					}}>Got it</Button>
				</Drawer>
				<div ref={spanRef}></div>
			</div>`,
      },
    },
  },
};

export const PlaygroundLite = ({
  maintitle = 'Title',
  subtitle = 'Subtitle',
  showBackdrop = true,
  ...args
}: DrawerProps) => {
  const [openDrawer1, setOpenDrawer1] = useState(false);
  const [openDrawer2, setOpenDrawer2] = useState(true);
  const [openDrawer3, setOpenDrawer3] = useState(false);
  const [openDrawer4, setOpenDrawer4] = useState(false);
  const spanRef = React.useRef(null);
  return (
    <div className="p-m" style={{ height: '400px', zIndex: 2 }}>
      <Button
        aria-label="anchor top"
        className="m-s"
        onClick={() => {
          setOpenDrawer1(true);
        }}
        startEnhancer={<ArrowUpward size="small" />}
      >
        From top
      </Button>
      <Button
        aria-label="anchor left"
        className="m-s"
        onClick={() => {
          setOpenDrawer2(true);
        }}
        startEnhancer={<ArrowBack size="small" />}
      >
        From left
      </Button>
      <Button
        aria-label="anchor right"
        className="m-s"
        onClick={() => {
          setOpenDrawer3(true);
        }}
        startEnhancer={<ArrowForward size="small" />}
      >
        From right
      </Button>
      <Button
        aria-label="anchor bottom"
        className="m-s"
        onClick={() => {
          setOpenDrawer4(true);
        }}
        startEnhancer={<ArrowDownward size="small" />}
      >
        From bottom
      </Button>
      <Drawer
        {...args}
        mountNode={spanRef.current}
        maintitle={maintitle}
        subtitle={subtitle}
        showBackdrop={showBackdrop}
        anchor="top"
        isOpen={openDrawer1}
        onClose={() => {
          setOpenDrawer1(false);
        }}
      >
        <PlaceholderComponent />
        <Button
          className="m-m"
          onClick={() => {
            setOpenDrawer1(false);
          }}
        >
          Got it
        </Button>
      </Drawer>
      <Drawer
        {...args}
        mountNode={spanRef.current}
        maintitle={maintitle}
        subtitle={subtitle}
        showBackdrop={showBackdrop}
        anchor="left"
        isOpen={openDrawer2}
        onClose={() => {
          setOpenDrawer2(false);
        }}
      >
        <PlaceholderComponent />
        <Button
          className="m-m"
          onClick={() => {
            setOpenDrawer2(false);
          }}
        >
          Got it
        </Button>
      </Drawer>
      <Drawer
        {...args}
        mountNode={spanRef.current}
        maintitle={maintitle}
        subtitle={subtitle}
        showBackdrop={showBackdrop}
        anchor="right"
        isOpen={openDrawer3}
        onClose={() => {
          setOpenDrawer3(false);
        }}
      >
        <PlaceholderComponent />
        <Button
          className="m-m"
          onClick={() => {
            setOpenDrawer3(false);
          }}
        >
          Got it
        </Button>
      </Drawer>
      <Drawer
        {...args}
        mountNode={spanRef.current}
        maintitle={maintitle}
        subtitle={subtitle}
        showBackdrop={showBackdrop}
        anchor="bottom"
        isOpen={openDrawer4}
        onClose={() => {
          setOpenDrawer4(false);
        }}
      >
        <PlaceholderComponent />
        <Button
          className="m-m"
          onClick={() => {
            setOpenDrawer4(false);
          }}
        >
          Got it
        </Button>
      </Drawer>
      <div ref={spanRef}></div>
    </div>
  );
};
