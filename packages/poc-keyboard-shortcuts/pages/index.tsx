import React from 'react';
import { ClickToShow } from '../components/ClickToShow';
import { useKeyboardManagerState } from '../utils/hotkeys-provider';
import { useKeyboardShortcut } from "../utils/shortcuts-manager/hooks/useKeyboardShortcut";
import { LinkText } from '../components/LinkText';

function Shortcut({ children, className = '' }: React.ComponentProps<'span'>) {
  return (
    <code className={[
      'font-mono font-bold',
      'bg-gray-200 text-gray-700 ring-2 ring-gray-400',
      'py-1 px-2 mx-2 rounded-md',
      className
    ].join(' ')}>
      {children}
    </code>
  )
}

const IndexPage = () => {
  const { dispatch } = useKeyboardManagerState();
  
  const {
    keys,
    trigger,
  } = useKeyboardShortcut({
    id: 'TOGGLE_SHORTCUTS_DIALOG'
  });
  
  const { keys: alertKeys } = useKeyboardShortcut({
    id: 'ALERT_USER',
    handler: () => alert('Hi user')
  });

  return (
    <main className='h-full w-full max-w-3xl mx-auto flex flex-col space-y-24 items-center justify-center'>
      <p className='italic text-2xl font-sans'>
        Press{' '}
        <Shortcut>{keys}</Shortcut>
        {' '}or{' '}
        <LinkText
          as='button'
          onClick={() => trigger && trigger()}
        >
          click here
        </LinkText>
        {' '}to see available shortcuts.
      </p>
      

      <p className='italic text-base font-sans'>
        Press
        <Shortcut>{alertKeys}</Shortcut>
        to trigger an alert.
      </p>

      <div>
        <ClickToShow trigger={<>Panel 1</>}>The first panel</ClickToShow>
        <ClickToShow trigger={<>Panel 2</>}>The second panel</ClickToShow>
        <ClickToShow trigger={<>Panel 3</>}>The third panel</ClickToShow>
      </div>
    </main>
  )
}

export default IndexPage
