import React from 'react';
import ReactToPrint from "react-to-print";
import { useKeyboardManagerState } from '../../hotkeys-provider';
import { useKeyboardShortcut } from "../hooks/useKeyboardShortcut";
import { KeyboardShortcutState } from "../redux/types";
import { serializeShortcuts } from "../utils/serializeShortcuts";
import { LinkText } from '../../../components/LinkText';
import { InputCaptureKeyboardShortcut } from './InputCaptureKeyboardShortcut';
import { StringWithMatches } from './StringWithMatches';
import { downloadObjectAsJson } from '../utils/downloadBlob';
import { groupBy } from '../utils/groupBy';
import { useFullTextSearch, ResultItem } from '../hooks/useFullTextSearch';
import { fileChangeEventHandler } from '../utils/fileChangeEventHandler';
import { getPotencialConflict } from '../redux/reducer';
import { Conflict } from '../redux/types';
import { Shortcut } from './Shortcut';

type GroupedItem = Record<string, ResultItem<KeyboardShortcutState>[]>;



export function ShortcutsPanel() {
  const ref = React.useRef<HTMLInputElement | null>(null)
  const { state, dispatch } = useKeyboardManagerState();
  const [isOpened, setIsOpened] = React.useState(false);
  const [conflict, setConflict] = React.useState<Conflict | null>(null);
  

  React.useEffect(() => {
    dispatch({ type: 'SET_SHORTCUT_PANEL_STATE', payload: { isOpened }});
  }, [isOpened]);
  
  const toggle = () => setIsOpened(isOpened => !isOpened);
  const shortcuts = Object.values(state.shortcuts);
  const { results, inputProps } = useFullTextSearch<KeyboardShortcutState>({
    items: Object.values(state.shortcuts),
    key: 'name',
  });
  const groups = Array.from(new Set(shortcuts.map(s => s.group || 'General')));
  const [groupedResults, setGroupedResults] = React.useState<GroupedItem> ({});
  React.useEffect(() => {
    setGroupedResults(groupBy(results, i => i.item.group || 'General'));
  }, [results]) 

  function exportShortcuts() {
    downloadObjectAsJson('shortcuts.json', serializeShortcuts(state));
  }

  async function importShortcuts(event: React.ChangeEvent<HTMLInputElement>) {
    const shortcuts = await fileChangeEventHandler<Record<string, { isActive: boolean, keys: string }>>(event);
    if (shortcuts) {
      dispatch({ type: 'IMPORT_SHORTCUTS', payload: { contents: shortcuts } })
    }
  }
  
  useKeyboardShortcut({ 
    id: 'TOGGLE_SHORTCUTS_DIALOG',
    handler: toggle
  });

  const selfRef = React.useRef<HTMLDivElement | null>(null);

  return (
    <>
    {/* <style dangerouslySetInnerHTML={{__html: `
      @media print {
        @page { size: landscape; }
      }
    `}}>
      
    </style> */}
      <aside
        ref={selfRef}
        className={[
          'print:static print:max-w-none print:w-full print:h-auto print:bg-white',
          'fixed h-screen max-w-lg overflow-y-hidden right-0 top-0 bg-gray-100',
          isOpened
            ? 'flex flex-col'
            : 'hidden'
        ].join(' ')}
      >
        <div className='px-3 py-4'>
          <div className="flex items-center justify-between space-x-5 mb-4">
            <h2 className='text-2lg font-bold'>Keyboard Shortcuts</h2>
            <LinkText className='print:hidden' as='button' onClick={toggle}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className='w-5 h-5'>
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
              <span className='sr-only'>Close</span>
            </LinkText>
          </div>

          <input
            type='search'
            aria-label='Search shortcuts'
            className='print:hidden w-full p-2'
            {...inputProps}
            placeholder='Search shortcuts by name or group' />
        </div>
        <div className='px-3 py-4 overflow-y-auto'>
          {shortcuts.length > 0 ? (
            <div className='space-y-4'>
              {[
                ...groups,
                // ...groups,
                // ...groups,
                // ...groups,
                // ...groups,
                // ...groups,
                // ...groups,
                // ...groups
              ].map(group => (
                <div key={group}>
                
                <h3 className='text-md font-bold'>{group === 'undefined' ? 'General' : group}</h3>
                <ul className='space-y-1'>
                  {(groupedResults[group] ?? []).map(({item, matches }) => {
                    const itemState = state.shortcuts[item.id];
                    const { id, name, description, isDesactivatable } = item;
                    return (
                      <li key={id} className='flex items-center space-x-2'>
                        <input
                          id={`shortcut-is-in-page-${id}`}
                          type='checkbox'
                          name={`${id}-isInPage`}
                          disabled={isDesactivatable === false}
                          onChange={(_event) => {
                            const potencialConflict = getPotencialConflict(state, id);
                            if (potencialConflict) {
                              setConflict({
                                type: 'ACTIVE',
                                id,
                                conflictingKey: potencialConflict
                              })
                            } else {
                              dispatch({ type:'TOGGLE_IS_ACTIVE', payload: { id } })
                            }
                          }}
                          checked={itemState.isActive}
                        />
                        <label
                          className={[
                            'flex-grow flex flex-col space-y-1 text-sm',
                            itemState.isInPage ? 'text-gray-700' : 'text-gray-400 italic'
                          ].join(' ')}
                          htmlFor={`shortcut-is-in-page-${id}`}>
                            <div className="flex flex-col">
                              
                                <StringWithMatches text={name} matches={matches} />
                            </div>
                          {description ? (
                            <span className='text-gray-600'>{description}</span>
                          ) : null}
                        </label>
                        <InputCaptureKeyboardShortcut
                          state={state.shortcuts[item.id]}
                          aria-label='Shortcut'
                          className='w-20 leading-4 text-center font-mono text-xs text-gray-700 border-gray-800 bg-gray-50 focus:bg-white'
                          onComplete={value => {
                            const potencialConflict = getPotencialConflict(state, id, value);
                            if (potencialConflict) {
                              setConflict({
                                type: 'KEYS',
                                id,
                                keys: value,
                                conflictingKey: potencialConflict
                              });
                              // alert('conflict bro');
                            } else {
                              dispatch({ type: 'SET_SHORTCUT_KEYS', payload: { id, keys: value } })
                            }
                          }}
                        />

                        
                        <LinkText className='print:hidden' as='button' onClick={(_event) => dispatch({ type: 'RESET_SHORTCUT_KEYS', payload: { id } })}>
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                            <span className='sr-only'>reset</span>
                          </svg>
                        </LinkText>
                      </li>
                    )
                  })}
                </ul>


              </div>
            ))}
            </div>
          ): (
            <p>No shortcuts</p>
          )}
        </div>
        <div className='px-3 py-4'>
          <div className='print:hidden flex items-center justify-between space-x-6'>
            <LinkText as='button' onClick={exportShortcuts}>⬇️ &nbsp;Export</LinkText>
            <LinkText
              as='button'
              onClick={() => {
                if (ref.current) {
                  ref.current.click();
                }
              }}>
                ⬆️ &nbsp;Import
              </LinkText>
            <input
              ref={ref}
              type='file'
              name='shortcuts'
              aria-label='select shortcuts file'
              onChange={importShortcuts}
              className='sr-only'
              />
            <ReactToPrint
              trigger={() => <LinkText as='button'>🖨️ &nbsp;Print</LinkText>}
              // @ts-ignore
              content={() => selfRef.current}
            />
          </div>
        </div>
      </aside>
      
      {conflict ? (
        <>
          <Modal
            // @ts-ignore
            title={
              conflict.type === 'KEYS'
                ? <><Shortcut>{ conflict.keys }</Shortcut> already used in another active shortcut.</>
                : <>A shortcut with keys <Shortcut>{ state.shortcuts[conflict.conflictingKey].keys }</Shortcut> is already active.</>
            }
            actions={(
              <div className="flex space-x-5">
                <ButtonSecondary
                  type='button'
                  onClick={() => setConflict(null)}>
                  Discard changes
                </ButtonSecondary>
                {state.shortcuts[conflict.conflictingKey]?.isDesactivatable === false ? null : (
                  <ButtonPrimary onClick={() => {
                    dispatch({ type: 'OVERRIDE_CONNFLICT', payload: conflict })
                    setConflict(null);
                  }}>
                    Disable "{state.shortcuts[conflict.conflictingKey]?.name}"
                  </ButtonPrimary>
                )}
              </div>
            )}
          >
            {conflict.type === 'KEYS' ? (
                <>
                  <p>
                    You can't have two active shortcuts with the same keys. The keys you recorded for <span className='font-semibold text-gray-700'>"{state.shortcuts[conflict.id]?.name}"</span>
                    {' '}are already defined for <span className='font-semibold text-gray-700'>"{state.shortcuts[conflict.conflictingKey]?.name}"</span>.
                  </p>
                  {/* <p>You can either <span className='font-semibold text-gray-700'>discard changes</span> or <span className='font-semibold text-gray-700'>disable "{state.shortcuts[conflict.conflictingKey]?.name}"</span></p> */}
                </>
              ) : (
                <>
                  <p>
                    You can't have two active shortcuts with the same keys.
                    You activated the <span className='font-semibold text-gray-700'>"{state.shortcuts[conflict.id]?.name}"</span>, which as the same keys as
                    <span className='font-semibold text-gray-700'>"{state.shortcuts[conflict.conflictingKey]?.name}"</span>.
                  </p>

                  {state.shortcuts[conflict.conflictingKey]?.isDesactivatable === false ? (
                    <>
                      <p>
                        As the shortcut <span className='font-semibold text-gray-700'>"{state.shortcuts[conflict.conflictingKey]?.name}"</span> can't be disabled, you need
                        {' '}<span className='font-semibold text-gray-700'>Discard changes</span>.
                      </p>

                      <p>
                        If you want to activate this shortcut, you first need to change its keys and activate it after.
                      </p>
                    </>
                  ) : (
                    <p>
                      You can either <span className='font-semibold text-gray-700'>discard changes</span> or <span className='font-semibold text-gray-700'>disable "{state.shortcuts[conflict.conflictingKey]?.name}"</span>
                    </p>
                  )}

                  
                </>
              )}

          </Modal>
          <div className='fixed flex items-center justify-center top-0 left-0 right-0 bottom-0 bg-black bg-opacity-30'>
            <div className='bg-gray-50 p-2 max-w-6xl bg-white shadow-md space-y-4'>

            </div>
          </div>
        </>
      ) : null} 
    </>
  )
}



function ButtonPrimary(props: React.ComponentProps<'button'>) {
  return (
    <div className="inline-flex rounded-md shadow">
        <button className="inline-flex items-center justify-center px-4 py-2  border border-transparent text-base font-semibold rounded-md text-white bg-indigo-600 hover:bg-indigo-700" {...props} />
      </div>
  )
}

function ButtonSecondary(props: React.ComponentProps<'button'>) {
  return (
    <div className="inline-flex rounded-md shadow">
      <button className="inline-flex items-center justify-center px-4 py-2  border border-transparent text-base font-semibold rounded-md text-indigo-600 bg-white hover:bg-indigo-50" {...props} />
    </div>
  )
}


function Modal({
  title,
  children,
  actions
}: { title: React.ReactNode, actions: React.ReactNode  } & React.ComponentProps<'div'>) {
  return (
    <>
      {/* <!-- This example requires Tailwind CSS v2.0+ --> */}
      <div className="fixed z-10 inset-0 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
        <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
          {/* <!--
            Background overlay, show/hide based on modal state.

            Entering: "ease-out duration-300"
              From: "opacity-0"
              To: "opacity-100"
            Leaving: "ease-in duration-200"
              From: "opacity-100"
              To: "opacity-0"
          --> */}
          <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true"></div>

          {/* <!-- This element is to trick the browser into centering the modal contents. --> */}
          <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

          {/* <!--
            Modal panel, show/hide based on modal state.

            Entering: "ease-out duration-300"
              From: "opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
              To: "opacity-100 translate-y-0 sm:scale-100"
            Leaving: "ease-in duration-200"
              From: "opacity-100 translate-y-0 sm:scale-100"
              To: "opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
          --> */}
          <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-xl">
            <div className="bg-white px-4 pt-5 pb-4">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100">
                  {/* <!-- Heroicon name: outline/exclamation --> */}
                  <svg className="h-8 w-8 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>

                <h3 className="text-lg leading-6 font-medium text-gray-900" id="modal-title">
                  {title}
                </h3>
              </div>
              <div className="mt-4 text-sm text-gray-500 space-y-4">
                {children}
              </div>
            </div>
            <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
              {actions}
              {/* <button type="button" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:ml-3 sm:w-auto sm:text-sm">
                Deactivate
              </button>
              <button type="button" className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">
                Cancel
              </button> */}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}