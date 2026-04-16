import React from 'react';
import { KeyboardActionContext } from '../types';

export const processEnterSelection = (context: KeyboardActionContext) => {
  const { state, actions } = context;

  if (state.isListOpen) {
    const selectedValue = state.filteredDossiers[state.highlightedIndex] || state.inputValue;
    actions.updateInputValue(selectedValue);
    actions.commitPreviousValue(selectedValue);
    actions.setFilteredDossiers(state.initialDossiers);
    actions.setIsContextMenuButtonDisabled(false);
    actions.setIsListOpen(false);
    actions.onInputEnterKeyDownEvent();
  } else if (state.inputValue) {
    actions.onInputEnterKeyDownEvent();
  }
};

export const processArrowNavigation = (event: React.KeyboardEvent<HTMLDivElement>, context: KeyboardActionContext) => {
  const { state, refs, actions } = context;

  event.preventDefault();

  if ((state.isError && !state.isListOpen) || !state.isListOpen) {
    if (state.isError) actions.setIsError(false);
    actions.openListAndHighlightTheItem();
    return;
  }

  const direction = actions.isKeyPressed(event, 'ArrowUp') ? -1 : 1;
  const base =
    state.highlightedIndex === -1 && direction === -1 ? state.filteredDossiers.length : state.highlightedIndex;

  const newIndex = (base + direction + state.filteredDossiers.length) % state.filteredDossiers.length;

  actions.setHighlightedIndex(newIndex);
  actions.updateInputValue(state.filteredDossiers[newIndex]);

  const selected = refs.listRef.current?.querySelectorAll('li[data-index]')[newIndex];
  if (selected) {
    selected.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
};

export const isKeyPressed = (event: React.KeyboardEvent<HTMLDivElement>, lookFor: string) => {
  if (event.code) {
    return event.code.toLowerCase() === lookFor.toLowerCase();
  }

  if (event.key) {
    return event.key.toLowerCase() === lookFor.toLowerCase();
  }
};

export const isEnterPressed = (event: React.KeyboardEvent<HTMLDivElement>) => {
  return isKeyPressed(event, 'Enter') || isKeyPressed(event, 'NumpadEnter');
};

export const isArrowUpDownPressed = (event: React.KeyboardEvent<HTMLDivElement>) => {
  return isKeyPressed(event, 'ArrowUp') || isKeyPressed(event, 'ArrowDown');
};
