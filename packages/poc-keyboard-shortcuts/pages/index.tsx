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

function getParents(el, parentSelector) {
  if (!el) {
    return null;
  }
  if (parentSelector === undefined) {
      parentSelector = document;
  }
  var parents = [];
  var p = el.parentNode;
  while (p !== parentSelector) {
      var o = p;
      parents.push(o);
      p = o.parentNode;
  }
  parents.push(parentSelector);
  return parents;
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
    handler: () => alert('Hi user'),
    enableOnInput: false,
    enableOnTextare: false, 
  });

  useKeyboardShortcut({
    id: 'GO_TO_SUBMIT_BUTTON',
    handler: () => {
      console.log('should go to submit form');
      const focusedElement = document.activeElement;
      console.log({ focusedElement });



      if (!focusedElement) {
        return;
      }

      const parentForm = focusedElement.closest('.test');
      console.log({ parentForm });

      const submitEl = parentForm?.querySelector(`button[type='submit']`);
      // find currently in-focus form and focus its submit button.

      console.log({ submitEl });

      if (submitEl) {
        submitEl.focus();
      }
    }
  })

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


{/*
  1. Currently Bypass Global Keyboard shortcuts by stopping propagationn of keydown, however, it stop all shortcuts.
  2. It would be possible to disable some shortcuts on all inputs or textarea but keep the others.
  3. By default, all global shortuts are disabled within input/textarea. Change POC to reflect that and allow enabling
  a specific global shortcut in these conditions.
  2. Encourage teams to use "untaken" shortcuts (shift, control --> CTROL+ALT).
*/}
  <div className="test">
    <div className="test">
      <form>
        <button type='button'>button befores</button>
        <label>
          Form 1 Field:
          <input onKeyDown={e => e.stopPropagation()} />
        </label>
        <button type='submit'>Submit Form 1</button>
      </form>
    </div>
    <div className="test">
      <form>
        <label>
          Form 2 Field:
          <input />
        </label>
        <button type='submit'>Submit Form 2</button>
      </form>  
    </div>
    <button>asdasd</button>
  </div>

    
      
      

      {/* <p className='italic text-base font-sans'>
        Press
        <Shortcut>{alertKeys}</Shortcut>
        to trigger an alert.
      </p>

      <div>
        <ClickToShow trigger={<>Panel 1</>}>The first panel</ClickToShow>
        <ClickToShow trigger={<>Panel 2</>}>The second panel</ClickToShow>
        <ClickToShow trigger={<>Panel 3</>}>The third panel</ClickToShow>
      </div> */}
    </main>
  )
}

export default IndexPage
