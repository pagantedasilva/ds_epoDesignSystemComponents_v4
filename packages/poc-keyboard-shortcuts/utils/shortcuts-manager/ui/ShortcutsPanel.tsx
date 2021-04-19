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

type GroupedItem = Record<string, ResultItem<KeyboardShortcutState>[]>;

export function ShortcutsPanel() {
  const ref = React.useRef<HTMLInputElement | null>(null)
  const { state, dispatch } = useKeyboardManagerState();
  const { conflicts } = state;
  const [isOpened, setIsOpened] = React.useState(false);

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
          'fixed h-screen max-w-lg overflow-y-auto right-0 top-0 bg-gray-100 px-3 py-4' 
        ].join(' ')}
        hidden={!isOpened}
      >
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
          className='print:hidden w-full mb-8 p-2'
          {...inputProps}
          placeholder='Search shortcuts by name or group' />

        {conflicts.length > 0 ? (
          <div className='bg-red-100 text-sm p-2'>
            Alert!
            {conflicts.length === 1 ? (
              `The shortcut "${conflicts[0]}" is already in use`
            ) : (
              `The shortcuts "${conflicts.join(', ')}" are already in use`
            )}
          </div>
        ) : null}

        
        

          
        {shortcuts.length > 0 ? (
          <div className='space-y-4'>
            {groups.map(group => (
              <div key={group}>
              
              <h3 className='text-md font-bold'>{group === 'undefined' ? 'General' : group}</h3>
              <ul className='space-y-1'>
                {(groupedResults[group] ?? []).map(({item, matches }) => {
                  const itemState = state.shortcuts[item.id];
                  const { id, name, description, isActive, isInPage, initialKeys, keys } = item;
                  return (
                    <li key={id} className='flex items-center space-x-2'>
                      <input
                        id={`shortcut-is-in-page-${id}`}
                        type='checkbox'
                        name={`${id}-isInPage`}
                        onChange={(_event) => {
                          dispatch({ type:'TOGGLE_IS_ACTIVE', payload: { id } })
                        }}
                        checked={itemState.isActive}
                      />
                      <label
                        className={[
                          'flex-grow flex flex-col space-y-1 ',
                          itemState.isInPage ? '' : 'line-through'
                        ].join(' ')}
                        htmlFor={`shortcut-is-in-page-${id}`}>
                          <div className="flex flex-col">
                            {/* <span className='text-gray-800'>
                              {name}
                            </span> */}
                            <span className='text-gray-800'>
                              <StringWithMatches text={name} matches={matches} />
                            </span>
                          </div>
                        {description ? (
                          <span className='text-gray-600'>{description}</span>
                        ) : null}
                      </label>
                      <InputCaptureKeyboardShortcut
                        state={state.shortcuts[item.id]}
                        aria-label='Shortcut'
                        className='w-24 p-1 text-center font-mono text-xs'
                        onComplete={value => {
                          dispatch({ type: 'SET_SHORTCUT_KEYS', payload: { id, keys: value } })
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

        <div className='print:hidden mt-8 flex items-center justify-between space-x-6'>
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
      </aside> 
    </>
  )
}


