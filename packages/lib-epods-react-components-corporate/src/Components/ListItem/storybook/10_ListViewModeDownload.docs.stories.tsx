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

export const Download = () => {
  const { handleKeyDown, setupParent } = useSimpleFocusManager({ xaxisarrows: false });
  const [css] = useStyletron();

  const items = [
    {
      title: 'Download title',
      description:
        'PDF 1,2MB I Presentation of the film ”Exploring Art at the European Patent Office” & night tours on art in the public space',
      image: <img src="https://picsum.photos/180/100" />,
      simpleIcon: 'file_download',
    },
    {
      title: 'Download title',
      description:
        'PDF 1,2MB I Presentation of the film ”Exploring Art at the European Patent Office” & night tours on art in the public space',
      image: <img src="https://picsum.photos/180/100" />,
      simpleIcon: 'file_download',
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
                image={item.image}
                simpleIcon={item.simpleIcon}
                onKeyDown={(e) => {
                  handleKeyDown(e, index, items.length);
                }}
                dataKbKey={index}
                className={`border-0 m-0 ${css({
                  cursor: 'pointer',
                })}`}
                mainContentClassName="align-self-center"
              />
              {index < items.length - 1 && <hr className="m-0 border-0 border-top" />}
            </>
          );
        })}
      </div>
    </div>
  );
};
