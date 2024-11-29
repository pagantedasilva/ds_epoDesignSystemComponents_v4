import { Item } from '@epo/epods-react-components/lib/Components/ItemList/components/Item';
import { useSimpleFocusManager } from '@epo/epods-react-components/lib/Lib/SimpleFocusManager';
import React from 'react';
import { ListItem } from '..';
import { StorybookImageMock } from '../../CardSubcomponents/StorybookImageMock';
import { useStyletron } from '../../../Themes';

export default {
  title: 'Navigation/ListItem/Lists/Views Mode',
  component: ListItem,
  argTypes: {},
  args: {
    story: 'prod',
  },
};

export const ProceduralForms = () => {
  const { handleKeyDown, setupParent } = useSimpleFocusManager({ xaxisarrows: false });
  const [css] = useStyletron();

  const items = [
    {
      title: '1507.2',
      description:
        'Communication pursuant to Rule 2(1) EPC and Article 7 of the Decision of the President of the EPO dated 12.07.2007 on the use of facsimile',
      tags: [{ label: '2021' }, { label: 'Tag 2' }, { label: 'Tag 3' }, { label: 'Tag 4' }, { label: 'Tag 5' }],
      languages: ['English', 'German', 'French'],
      actionsIcon: [
        {
          icon: 'file_download',
          action: () => {
            alert('click');
          },
        },
      ],
    },
    {
      title: '1507.2',
      description:
        'Communication pursuant to Rule 2(1) EPC and Article 7 of the Decision of the President of the EPO dated 12.07.2007 on the use of facsimile',
      tags: [{ label: '2021' }, { label: 'Tag 2' }, { label: 'Tag 3' }, { label: 'Tag 4' }, { label: 'Tag 5' }],
      languages: ['English', 'French'],
      actionsIcon: [
        {
          icon: 'file_download',
          action: () => {
            alert('click');
          },
        },
      ],
    },
  ];

  return (
    <div className={`d-flex align-items-stretch p-relative`}>
      <div className={`border-top border-bottom`} style={{ width: '100%' }} {...setupParent()}>
        {items.map((item, index) => {
          return (
            <>
              <ListItem
                title={item.title}
                description={item.description}
                languages={item.languages}
                tags={item.tags}
                actionsIcon={item.actionsIcon}
                simpleIcon={false}
                onKeyDown={(e) => {
                  handleKeyDown(e, index, items.length);
                }}
                dataKbKey={index}
                className={`border-0 m-0 ${css({
                  cursor: 'pointer',
                })}`}
              />
              {index < items.length - 1 && <hr className="m-0 border-0 border-top" />}
            </>
          );
        })}
      </div>
    </div>
  );
};
