import React, { ReactNode, useState } from 'react';
import { EPOLogoBase64, HeaderNeutral, HeaderNeutralProps } from '..';
import { useStyletron } from '../../../Themes';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Avatar } from '../../Avatar';
import { Button } from '../../Button';
import { Drawer, DrawerTitle } from '../../Drawer';
import { Input } from '../../Input';
import { Link } from '../../Link';
import { Sidebar, SidebarGroup, SidebarItem } from '../../Sidebar';

const logo = require('./EPO-logo.gif');

export default {
  title: 'EPO/Header/Variants/Neutral',
  component: HeaderNeutral,
  argTypes: {
    ...getStorybookBaseTableConfig,
  },
  parameters: {
    actions: {},
    docs: {
      description: {
        component: 'Header appears in the main region on the top of the page',
      },
    },
  },
};

export const HeaderNeutralDemo = () => {
  const customUtilities: {
    tooltip?: string;
    content: ReactNode;
    shortcut?: string;
  }[] = [
    {
      content: (
        <Button
          theme="toggle"
          aria-label="custom utility"
          iconBefore="mode_edit"
          style={{ width: '60px' }}
          className="h-100 px-l border-0 rounded-0"
          onClick={() => console.log('Custom utility')}
        ></Button>
      ),
    },
  ];
  return (
    <div style={{ margin: 0 }}>
      <HeaderNeutral
        backgroundColor="var(--epods--color-bg)"
        zIndex={101}
        connectivityStatus
        globalNavigation
        hamburgerMenu
        help
        keyboardShortcut
        languageSelector
        search
        searchButton
        secondWindow
        settings
        themeSwitch
        voiceCommand
        neutralLogo={
          <a href="https://www.epo.org" title="Go to EPO Homepage" aria-label="Go to EPO Homepage">
            <img src={EPOLogoBase64} alt="Logo placeholder" />
          </a>
        }
        productName="EPO Design System"
        username="Enric Ruhi Velasco"
        onClickKeyboardShortcut={() => console.log('Shortcut clicked')}
        onClickAvatar={() => console.log('avatar clicked')}
        onSearchType={(event) => console.log(event.nativeEvent.key)}
        onHamburgerMenu={() => console.log('Menu clicked')}
        customUtilities={customUtilities}
      />
    </div>
  );
};
