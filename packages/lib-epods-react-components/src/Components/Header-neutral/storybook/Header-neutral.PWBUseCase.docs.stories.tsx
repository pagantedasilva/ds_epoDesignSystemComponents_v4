import React from 'react';

import { HeaderNeutral, HeaderNeutralProps } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { argTypes } from './config/argTypes';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { MIcon } from '../../Icon';
import { Button } from '../../Button';
import { headerShortcuts } from './shortcuts/headerShortcuts';
import apps from '../../AppSwitcher/storybook/pwb-nav-data';
import { KeyboardShortcutsProvider } from '../../../Lib/KeyboardShortcuts';

import './styles/PWB.scss';
import { useKeyboardShortcut } from '../../../Lib/KeyboardShortcuts/hooks/useKeyboardShortcut';
import HelpContainer from './components/HelpContainer';
import PWBAppSwitcherWrapper from './components/PWBAppSwitcherWrapper';

export default {
  title: 'EPO/HeaderNeutral/Variants',
  component: HeaderNeutral,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/y4uuRPB9gh8v8qxIVKr8Mt/branch/GHxUERk9wdzzukVJtyddH4/UI-kit-3.1---Next-(BETA)?type=design&node-id=5668-11578&mode=design&t=6gf4OP4Q5tpEieDX-0', // <-- paste here!
    },
  },
};

const HeaderNeutralSample = React.forwardRef<HTMLElement, HeaderNeutralProps>(({ ...args }, ref) => {
  const [isCustomSidebarClassname, setIsCustomSidebarClassname] = React.useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  useKeyboardShortcut({
    id: 'HEADER_SIDEBAR',
    handler: () => {
      if (ref && 'current' in ref && ref.current) {
        const headerElement = ref.current as HTMLElement;
        (headerElement.querySelector('[data-id="header-sidebar-button"]') as HTMLButtonElement).click();
      }
    },
  });

  useKeyboardShortcut({
    id: 'HEADER_HELP',
    handler: () => {
      if (ref && 'current' in ref && ref.current) {
        const headerElement = ref.current as HTMLElement;
        (headerElement.querySelector('[data-id="Open Help"]') as HTMLButtonElement).click();
      }
    },
  });

  useKeyboardShortcut({
    id: 'HEADER_APP_SWITCHER',
    handler: () => {
      if (ref && 'current' in ref && ref.current) {
        const headerElement = ref.current as HTMLElement;
        (headerElement.querySelector('[data-id="Apps switcher storybook"]') as HTMLButtonElement).click();
      }
    },
  });

  const AppSwitcherContainer = () => (
    <PWBAppSwitcherWrapper
      apps={apps}
      onStateChange={(newUserData) => {
        console.log(newUserData);
      }}
      dragOverlayZIndex={1142}
    />
  );

  return (
    <>
      <HeaderNeutral
        {...args}
        ref={ref}
        tooltipProductLogo="Task Management"
        showProductLogoTooltipWhenViewportWidthHas={900}
        toggleSidebar
        onClickSidebarToggle={() => {
          setIsSidebarOpen(!isSidebarOpen);
        }}
        onTouchStartSidebarToggle={(event) => {
          console.log('event touch', event);
          setIsSidebarOpen(!isSidebarOpen);
        }}
        sidebarIconToggleClassName={isCustomSidebarClassname && !isSidebarOpen ? 'pwb-sidebar' : ''}
        sidebarButton={{
          icon: {
            open: 'menu_close',
            close: 'menu_open',
          },
        }}
        utilityConfigProps={{
          help: {
            buttonProps: {
              isEnabled: true,
              tooltip: { open: 'close help', close: 'open help' },
              dataProjectMatomoId: 'click-help-project',
              onClick: (event) => {
                console.log('help', event);
              },
            },
            sideCanvasProps: {
              title: 'Help',
              container: HelpContainer,
            },
          },
          '2ndWindow': {
            buttonProps: {
              isEnabled: true,
              tooltip: 'Storybook 2ndWindow',
              dataProjectMatomoId: 'click-2ndWindow-project',
              onClick: (event) => console.log(event),
            },
          },
          appSwitcher: {
            buttonProps: {
              isEnabled: true,
              tooltip: { open: 'close app switcher', close: 'open app switcher' },
              dataProjectMatomoId: 'click-appSwitcher-project',
            },
            sideCanvasProps: {
              container: AppSwitcherContainer,
            },
          },
        }}
        productLogo
        productLogoContainer={<MIcon icon="toolbar_position_top" size="var(--epods--icon-medium)" />}
        productName={'Task Management'}
      />
      <div>
        <Button
          theme="toggle"
          isSelected={isCustomSidebarClassname}
          onClick={() => {
            setIsCustomSidebarClassname(!isCustomSidebarClassname);
          }}
          iconBefore={isCustomSidebarClassname ? 'visibility_off' : 'visibility'}
          style={{
            marginTop: 'var(--epods--space-inset-m)',
          }}
        >
          {isCustomSidebarClassname ? 'Disable blue dot behaviour' : 'Enable blue dot behaviour'}
        </Button>
      </div>
    </>
  );
});

export const PWBUseCase = () => {
  const ref = React.useRef<HTMLElement>(null);

  return (
    <KeyboardShortcutsProvider allShortcuts={headerShortcuts} workspace="HEADER_NEUTRAL_STORY" disableKSInternalDrawer>
      <HeaderNeutralSample ref={ref} />
    </KeyboardShortcutsProvider>
  );
};
