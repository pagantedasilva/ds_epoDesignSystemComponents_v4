import React from 'react';
import { useStyletron } from 'styletron-react';

export function DndItem({
  body, 
  selectable = true, 
  isSelected = false, 
  handleSelection, 
  isCopiable = true, 
  handleCopy, 
  isDeletable = true, 
  handleDelete}: any) {

  const [css] = useStyletron();

  return (
    <div className={css({
      padding: "var(--epods--space-inset-m)",
      display: "flex",
      gap: "var(--epods--space-inset-s)",
      width: '100%'
		})}>
      {/* first block: handler and checkbox  */}
      <div>H</div>
      { selectable && (
        <div onClick={handleSelection}>[{isSelected ? "x" : " "}]</div>
      )}
      
      {/* second block: body  */}
      <div className={css({flexGrow: "1"})}>{`${body ? body : ""} DndItem children component`} </div>

      {/* third  block: copy and delete buttons */}
      <div className={css({
        display: "flex",
        gap: "var(--epods--space-inset-s)",
      })}>
        {isCopiable && <div onClick={handleCopy}>C</div> }
        {isDeletable && <div onClick={handleDelete}>X</div> }
      </div>
    </div>
  );
}
