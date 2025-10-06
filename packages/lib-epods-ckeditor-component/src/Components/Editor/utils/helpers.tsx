export const applyStyles = (document: Document, dropdowns: Array<HTMLElement>, maxDropDownHeight: string) => {
  dropdowns.forEach((el: HTMLElement) => {
    //handle case for specialCharacters  plugin
    const grid = el.querySelector('.ck-character-grid') as HTMLElement | null;
    if (grid) {
      const parsedMaxHeight = parseInt(maxDropDownHeight);
      const adjustedHeight = isNaN(parsedMaxHeight) ? 155 : parsedMaxHeight - 70;
      grid.style.height = `${adjustedHeight}px`;
    }
  });

  //we dont need overflow auto for "more" button dropdown
  const groupedDropdown = document.querySelector('.ck-toolbar__grouped-dropdown');
  const specialPanel = groupedDropdown?.querySelector('.ck-dropdown__panel_sw') as HTMLElement | null;
  if (specialPanel) {
    specialPanel.style.maxHeight = maxDropDownHeight;
    specialPanel.style.overflow = 'visible';
  }
};
