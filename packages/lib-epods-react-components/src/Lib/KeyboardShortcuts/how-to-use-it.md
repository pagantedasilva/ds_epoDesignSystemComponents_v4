# Keyboard shortcuts tutorial 

## Setup

The following guide will help developer to setup the keyboard shortcut library for DS v3.0.x

- Import the DS library variables for Ds library. This is part of the DS setup but, it is added here for having the solution up and running

    ```js
    import { Provider as StyletronProvider } from 'styletron-react';
    import { Theme, BaseProvider } from '@epo/epods-react-components/lib/Themes';
    ```

- Then it is required to import the keyboard shortcut provider from DS library:

    ```js
    import { KeyboardShortcutsProvider } from '@epo/epods-react-components/lib/Lib/KeyboardShortcuts';
    ```

    An additional step is required for using keyboard shortcuts definitions:

    ```js
    import type { KeyboardShortcutDefinition } from '@epo/epods-react-components/lib/Lib/KeyboardShortcuts';```

 - The next step is not define the list of keyboards that you want to use in the application:

    ```js
    const KEYBOARD_SHORTCUTS: KeyboardShortcutDefinition[] = [
    {
        id: 'TOGGLE_USERS_LIST',
        name: 'Show/Hide user lists',
        initialKeys: 'alt+u',
        triggersInInputs: true,
    },
    {
        id: 'SELECT_ALL_DOCUMENTS',
        name: 'Select/all documents',
        initialKeys: 'ctrl+a',
    },
    {
        id: 'TOGGLE_EQUALISE_VIEWERS',
        name: 'Equalise preview or documents',
        initialKeys: 'alt+e',
        triggersInInputs: true,
    },
    ];
    ```

- Having the keyboard shortcut defined we can go on with the usage of the Keyboard provider. You can find below a snippet code about how to use integrate keybord shortcut library with DS library

    ```js
    <StyletronProvider value={engine}>
        <BaseProvider theme={Theme>
            <KeyboardShortcutsProvider
                allShortcuts={KEYBOARD_SHORTCUTS}
                disableManagement
                disableSpotlight
            >
                <App />
            </KeyboardShortcutsProvider>
        </BaseProvider>
    </StyletronProvider>
    ```

    `- engine - variable initialised in the following way. By the way, it is recommended to have a prefix`
    ```js
    const engine = new Styletron({ prefix: 'my-application-' });
    ```
    `- Theme - DS theme library (see above)`

    `- allShortcuts prop - the list of shortcuts defined ealier`

    `- disableManagement - panel of the keyboard management is disabled`

    `- disableSpotlight - spotlight of the keyboards is disabled`

    Previous steps are necessary for the setup of keyboard shortcuts library.

## How to use a keyboard shortcuts library

- Import the useKeyboardShortcut hook

    ```js
    import { useKeyboardShortcut } from '@epo/epods-react-components/lib/Lib/KeyboardShortcuts/hooks/useKeyboardShortcut';
    ```

- Use the hook to define what action should happen when user clicks on alt+u (see above the available shortcuts)

    ```js
    const { trigger } = useKeyboardShortcut({
        id: 'TOGGLE_USERS_LIST',
        handler: () => button.current?.click(),
    });
    ```

- And a sample of calling the shortcut

    ```js
    const onKeyDown = React.useCallback((event) => {
        if (event.altKey && event.key === 's') {
        trigger && trigger();
        }
        if (event.altKey && event.key === 'e') {
        triggerEqualiseViewers && triggerEqualiseViewers();
        }
    }, []);
    ```

That's all!





