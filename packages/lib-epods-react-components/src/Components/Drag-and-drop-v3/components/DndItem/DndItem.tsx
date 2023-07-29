import React from 'react';
import { useStyletron } from 'styletron-react';

export function DndItem({body}: any) {

  const [css] = useStyletron();

  return (
    <div className={css({
			backgroundColor: " #ccccff",
      padding: "16px",
		})}>
      {`${body} DndItem children component`} 
    </div>
  );
}
