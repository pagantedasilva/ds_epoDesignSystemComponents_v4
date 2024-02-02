import React from 'react';
import { Header } from '..';
import { KeyboardShortcutsProvider } from '../../../Lib/KeyboardShortcuts';
import { headerShortcuts } from '../shortcuts/headerShortcuts';
import { Primary } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { projects } from './mockData';

export default {
	title: 'EPO/HeaderNext/TestStories',
	component: Header,
    parameters: {
        docs: {
            page: () => (
                <div className="docstable">
                    <style>{playgroundStyles}</style>
                    <Primary />
                </div>
            )
        },
    },
};

export const HeaderNextTest = () => {
    return (
    <div id="theme-switcher-control" className="light">
        <KeyboardShortcutsProvider allShortcuts={headerShortcuts} workspace="UNIT_TEST">
            <Header
                data-testid="epo-header-test"
                backgroundColor="var(--epods--color-bg)"
                zIndex={101}
                epoLogo
                onClickEpoLogo={() => console.log('EPO logo click test')}
                neutralLogo={
                    <a
                        href="https://www.epo.org"
                        title="Go to EPO Homepage"
                        aria-label="Go to EPO Homepage"
                        data-testid="epo-logo-anchor"
                    >
                        <img src="https://via.placeholder.com/125x60" alt="Logo placeholder" />
                    </a>
                }
                productName="EPO Header-next Test"
                onClickProductName={() => console.log('test click product name')}
                hamburgerMenu
                languageSelector
                onClickSettings={() => console.log('test click settings')}
                settings
                searchButton
                globalNavigation
                search
                onSearchType={() => console.log('test type search bar')}
                onClickSearchButton={() => console.log('Test click search button')}
                connectivityStatus
                help
                voiceCommand
                onClickConnectivityStatus={() => console.log('test Connectivity Status')}
                onClickVoiceCommand={() => console.log('test language selector')}
                secondWindow
                onClickSecondWindow={() => console.log('test click second window')}
                onClickLanguageSelector={() => console.log('test language selector')}
                themeSwitch
                username="John Doe"
                onClickAvatar={() => console.log('avatar test click')}
                keyboardShortcut
                onClickKeyboardShortcut={() => console.log('test click Shortcuts')}
                onClickHelp={() => console.log('test click help')}
                isAppSwitcherDraggable
                loggedInUser={{
                    userId: '1',
                    userName: 'Pedro Agante Da Silva',
                    allProjects: projects,
                    highlightedProjects: projects,
                }}
            />
        </KeyboardShortcutsProvider>
    </div>
)};