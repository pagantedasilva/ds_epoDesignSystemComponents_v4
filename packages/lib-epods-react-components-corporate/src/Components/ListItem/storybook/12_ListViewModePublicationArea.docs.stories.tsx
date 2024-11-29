import { Item } from '@epo/epods-react-components/lib/Components/ItemList/components/Item';
import { useSimpleFocusManager } from '@epo/epods-react-components/lib/Lib/SimpleFocusManager';
import React from 'react';
import { ListItem } from '..';
import { StorybookImageMock } from '../../CardSubcomponents/StorybookImageMock';
import { useStyletron } from '../../../Themes';
import { ShowMorePanel } from '../../ShowMore';

export default {
  title: 'Navigation/ListItem/Lists/Views Mode',
  component: ListItem,
  argTypes: {},
  args: {
    story: 'prod',
  },
};

export const PublicationArea = () => {
  const { handleKeyDown, setupParent } = useSimpleFocusManager({ xaxisarrows: false });
  const [css] = useStyletron();

  const items = [
    {
      title: 'Patent litigation in Europe',
      subtitle: 'An overview of national law and practice in the EPC Contracting States',
      description: (
        <ShowMorePanel
          maxChars={120}
          extraChars={1000}
          text="5th edition 2019 - With contributions from the national offices of the 38 European Patent Organisation's contracting states, the fifth edition of the national offices of the 38 European Patent Organisation's contracting states."
        />
      ),
      image: <img src="https://picsum.photos/260/180" />,
      tags: [{ label: '2021' }, { label: 'Tag 2' }, { label: 'Tag 3' }, { label: 'Tag 4' }, { label: 'Tag 5' }],
      languages: ['English', 'German', 'French'],
      actionsIcon: [
        {
          icon: 'arrow_forward',
          action: () => {
            alert('click');
          },
        },
        {
          icon: 'file_download',
          action: () => {
            alert('click');
          },
        },
        {
          icon: 'shopping_cart',
          action: () => {
            alert('click');
          },
        },
      ],
    },
    {
      title: 'Patent litigationin Europe',
      subtitle: 'An overview of national law and practice in the EPC Contracting States',
      description: (
        <ShowMorePanel
          maxChars={120}
          extraChars={1000}
          text="5th edition 2019 - With contributions from the national offices of the 38 European Patent Organisation's contracting states, the fifth edition of the national offices of the 38 European Patent Organisation's contracting states."
        />
      ),
      image: <img src="https://picsum.photos/260/180" />,
      tags: [{ label: '2021' }, { label: 'Tag 2' }, { label: 'Tag 3' }, { label: 'Tag 4' }, { label: 'Tag 5' }],
      languages: ['English', 'French'],
      actionsIcon: [
        {
          icon: 'arrow_forward',
          action: () => {
            alert('click');
          },
        },
        {
          icon: 'file_download',
          action: () => {
            alert('click');
          },
        },
        {
          icon: 'shopping_cart',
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
                subtitle={item.subtitle}
                description={item.description}
                image={item.image}
                languages={item.languages}
                tags={item.tags}
                floatingActions
                simpleIcon={false}
                actionsIcon={item.actionsIcon}
                onKeyDown={(e) => {
                  handleKeyDown(e, index, items.length);
                }}
                dataKbKey={index}
                className={`border-0 m-0 ${css({
                  cursor: 'pointer',
                })}`}
                mainContentClassName="mr-0 mr-sm-xl pr-0 pr-sm-m"
                imageClassName={`${css({
                  aspectRatio: '180 / 258',
                  width: '180px',
                  height: 'auto',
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
