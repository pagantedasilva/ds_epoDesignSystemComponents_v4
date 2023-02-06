import * as React from 'react';

import { DragAndDrop } from '../Drag-and-drop';
import { IDummyProps } from './types';
import * as meta from '../../meta-data.json';

export const View = React.forwardRef((props: any) => {
    const { user } = props.items;

    return (
      <DragAndDrop
          data-epo={`epo-appSwitcher-${meta.version}`}
          dndTemplate="AppSwitcher"
          items={{highlightedProjects: user.highlightedProjects, allProjects: user.allProjects}}
      />
    );
});
