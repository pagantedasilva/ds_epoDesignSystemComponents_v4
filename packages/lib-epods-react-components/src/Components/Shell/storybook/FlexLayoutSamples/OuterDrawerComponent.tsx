import React, { useState } from 'react';
import { nanoid } from 'nanoid';
import { Button } from '../../../Button';
import { LayoutContainer } from '../../../../Lib/FlexLayout/styles';
import useFlexLayout from '../../../../Lib/FlexLayout/utils/hooks/useFlexLayout';
import { TabType } from '../../../../Lib/FlexLayout/types';
import { Dropdown } from '../../../Dropdown';
import { useStyletron } from '../../../../Themes';

export const OuterDrawerComponent: React.FC = () => {
  const options = [
    { label: 'List Component', id: 'listComponent' },
    { label: 'Form', id: 'form' },
  ];

  const [value, setValue] = useState([{ label: 'List Component', id: 'listComponent' }]);
  const { addTab, deleteTab, getTabs, addTabSet } = useFlexLayout();
  const [tabsList, setTabsList] = React.useState<TabType[]>(getTabs() || []);
  const [css] = useStyletron();

  const onGetTabsList = () => {
    const tabsList = getTabs();
    setTabsList(tabsList);
  };

  return (
    <LayoutContainer>
      <Button
        theme="primary"
        iconBefore="create"
        className="h-40 px-m mt-m mb-m border-0 rounded"
        onClick={() => {
          if (value.length > 0) {
            const id = nanoid();

            addTab({ component: value[0].id, name: `${id}`, id, props: { name: `${id}` } });
            onGetTabsList();
          }
        }}
      >
        Add tab
      </Button>
      <Dropdown
        className={css({ maxWidth: '400px' })}
        id="epo-dropdown-97586"
        value={value}
        onChange={(params) => setValue(params.value)}
        options={options}
      />
      <Button
        theme="primary"
        iconBefore="create"
        className="h-40 px-m mt-m mb-m border-0 rounded"
        onClick={() => {
          const id = nanoid();
          addTabSet({ component: value.id, name: `${id}`, id, props: { name: `${id}` } });
          // onGetTabsList();
        }}
      >
        Create tabset
      </Button>
      <ul className="m-m">
        {tabsList.map((item) => (
          <li className="m-m d-flex justify-content-between">
            {item.id}
            <Button
              theme="primary"
              iconBefore="create"
              className="h-40 px-m border-0 rounded"
              onClick={() => {
                deleteTab(item.id);
                onGetTabsList();
              }}
            >
              Delete tab
            </Button>
          </li>
        ))}
      </ul>
    </LayoutContainer>
  );
};
