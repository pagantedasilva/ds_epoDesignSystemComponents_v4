import * as React from 'react';
import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';

import { DragAndDrop } from '../Drag-and-drop-new';
import { IDummyProps } from './types';
import * as meta from '../../meta-data.json';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
    const { itemCount = 1 } = props;
    console.log('App switcher props: ', props);

    var mock = new MockAdapter(axios);
    mock.onGet("/users").reply(200, {
        users: [{ id: 1, name: "John Smith" }],
      });
      
      axios.get("/users").then(function (response) {
        console.log(response.data);
      });

    return (
        <DragAndDrop
            data-epo={`epo-appSwitcher-${meta.version}`}
            dndTemplate="AppSwitcher"
            itemCount={4}
            items={{selectedProjects: ['PWB'], allProjects: ['Ansera', 'DFR', 'Classera', 'Search Platform']}}
            {...props}
        />
    );
});
