import React from 'react';
import { useStyletron } from 'styletron-react';
import {Checkbox} from '../../../Checkbox';
import {Button} from '../../../Button';
import {Input} from '../../../Input';
import { DragIndicator } from "../../../../Icons/DragIndicator";
import { ContentCopy } from "../../../../Icons/ContentCopy";
import { Close } from "../../../../Icons/Close";

export function DndItem({
  itemId, 
  selectable, 
  isSelected = false, 
  handleSelection, 
  isCopiable, 
  handleCopy, 
  isDeletable, 
  handleDelete,
  ...customProps}: any) {

  const [css] = useStyletron();

  return (
    <div className={css({
        backgroundColor: 'white',
      padding: "var(--epods--space-inset-m)",
      display: "flex",
      gap: "var(--epods--space-inset-s)",
      width: '100%',
      alignItems: 'center',
		})}>
      {/* first block: handler and checkbox */}
      <DragIndicator />
      { selectable && (
          <Checkbox checked={isSelected} onChange={event => handleSelection(event, itemId)}/>
      )}

      {/* second block: body  */}
      <div className={css({flexGrow: "1", fleDdirection: 'row', display: 'flex', alignItems: 'center',})}>
        <Input value={itemId}  className={css({marginRight:"var(--epods--space-inset-s)", width: '200px' })} />
        
        {`DndItem children component`} 
      </div>

      {/* third block: copy and delete buttons */}
      <div className={css({
        display: "flex",
        gap: "var(--epods--space-inset-s)",
      })}>
        {isCopiable && <Button onClick={event => handleCopy(event, itemId)} theme="minimal" startEnhancer={<ContentCopy />}></Button> }
        {isDeletable && <Button onClick={event => handleDelete(event, itemId)}  theme="minimal" startEnhancer={<Close />}></Button> }
      </div>
    </div>
  );
}
