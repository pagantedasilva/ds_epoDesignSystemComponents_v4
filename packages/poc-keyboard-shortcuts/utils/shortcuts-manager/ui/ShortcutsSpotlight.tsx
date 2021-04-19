import React from 'react';
import Downshift from 'downshift'
import Fuse from 'fuse.js'
import { useKeyboardManagerState } from '../../hotkeys-provider';
import { useKeyboardShortcut } from "../hooks/useKeyboardShortcut";
import { useFullTextSearch } from '../hooks/useFullTextSearch';
import { KeyboardShortcutDefinition } from '../redux/types';
import { StringWithMatches } from './StringWithMatches';

export const ShortcutsSpotlight: React.FC = () => {
  const { state, dispatch } = useKeyboardManagerState();
  const { conflicts } = state;
  const [isOpened, setIsOpened] = React.useState(false);
  
  const toggle = () => setIsOpened(isOpened => !isOpened);
  useKeyboardShortcut({ 
    id: 'TOGGLE_SHORTCUTS_SPOTLIGHT',
    handler: toggle
  });
  const shortcuts = Object.values(state.shortcuts);
  const { results, inputProps } = useFullTextSearch<KeyboardShortcutDefinition>({
    items: Object.values(state.shortcuts),
    key: 'name',

  });

  const fuse = new Fuse(shortcuts, {
    includeMatches: true,
    shouldSort: false,
    minMatchCharLength: 2,
    findAllMatches: false,
    keys: ['name'],
    ignoreLocation: true,
    threshold: 0.3,
  })

  function itemToString(item: any) {
    return JSON.stringify(item);
  }
  const ref = React.useRef<HTMLInputElement | null>(null);
  const [clearedLast, setClearedLast] = React.useState(true);
  React.useEffect(() => {
    if (isOpened) {
      ref.current?.focus();
    }
  }, [isOpened])

  if (!isOpened) {
    return null;
  }

  return (
    <aside
      className={
        [
          'fixed top-0 right-0 bottom-0 left-0 flex items-center justify-center',
          isOpened ? 'block' : 'hidden'
        ].join(' ')
      }
      hidden={!isOpened}
    >
      <div className="absolute top-0 right-0 bottom-0 left-0 bg-gray-900 opacity-20" />
      <div className='relative w-96 m-auto opacity-100 shadow-xl bg-white rounded'>
        <Downshift
          initialInputValue=''
          onOuterClick={() => {
            toggle();
          }}
          onInputValueChange={(val) => {
            if (val === '') {
              if (clearedLast) {
                toggle();
              } else {
                setClearedLast(true);
              }
            } else {
              setClearedLast(false);
            } 
          }}
          onChange={(selection) => {
            setIsOpened(false);
            selection?.handler();
          }}
          itemToString={item => {
            if (!item) {
              return '';
            }
            return item.name;
          }}
        >
          {({
            getLabelProps,
            getInputProps,
            getToggleButtonProps,
            getMenuProps,
            getItemProps,
            isOpen,
            clearSelection,
            selectedItem,
            inputValue,
            highlightedIndex,
          }) => (
            <div className=''>
              <label {...getLabelProps()} className='sr-only'>Find a shortcut</label>
              <div className='relative'>
                <input
                  onBlur={() => toggle()}
                  className='p-4 text-large w-full'  
                  {...getInputProps({
                    ref,
                    isOpen,
                    placeholder: 'Shortcut search',
                  })}
                />
              </div>
              <div className='relative'>
                <ul className='absolute w-full bg-white'>
                {isOpen
                    ? fuse
                      .search(inputValue || '')
                      .filter(resultItem => {
                        if (resultItem.item.id === 'TOGGLE_SHORTCUTS_SPOTLIGHT') {
                          return false;
                        }
                        return resultItem.item.handler 
                      })
                      .map((resultItem, index) => (
                        <li
                          key={resultItem.item.id}
                          {...getItemProps({
                            item: resultItem.item,
                            index,
                            // @ts-ignore
                            isActive: highlightedIndex === index,
                            isSelected: selectedItem === resultItem.item,
                            
                          })}
                          className={[
                            'py-1 px-2',
                            highlightedIndex === index && 'bg-blue-200',
                            selectedItem === resultItem.item && 'bg-blue-500'
                          ].join(' ')}
                        >
                          <span className="text-md bold">
                            <StringWithMatches
                              text={resultItem.item.name}
                              matches={
                                [...Array.from(resultItem.matches ?? [{ indices: [] }])[0].indices] as Array<[number, number]>
                              }
                            />
                          </span>
                          {resultItem.item.description ? (
                            <span className="text-md">
                              {resultItem.item.description}
                            </span>
                          ) : null}
                        </li>
                      ))
                    : null}
                </ul>
                
              </div>
            </div>
          )}
        </Downshift>
      </div>
    </aside>
  )
}