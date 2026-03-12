import React from 'react';
import { DropdownButton } from '../../DropdownButton';
import { Button } from '../../Button';
import { ulStyles } from '../../DropdownButton/styles';
import { IMenuItem, IMenuItemBase } from '../../DropdownButton';

export default {
  title: 'Basics/DropdownButton/Patterns',
  component: DropdownButton,
};

const CardItem = ({ header }: { header: string }) => (
  <div className="d-flex flex-column h-auto border" style={{ maxWidth: '260px' }}>
    <div className="h-50 overflow-hidden w-100">
      <img src={`https://picsum.photos/seed/${encodeURIComponent(header)}/258/145`} />
    </div>
    <div className="h-50 pt-m pl-s pb-m pr-s">
      <h5 className="h5 m-0">{header}</h5>
      <p className="display-card mb-0">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
    </div>
  </div>
);

export const Sorting = () => {
  const items = [
    { label: 'Alphabetically (A-Z)', id: 'a' },
    { label: 'Alphabetically (Z-A)', id: 'z' },
  ];

  const initialCardHeaders = [
    'Luke Alphey',
    'Terese Alstin, Anna Haupt',
    'Akira Yoshino',
    'Sophie Wilson',
    'Ben Wiens, Danny Epp',
    'Kai Wu and team',
  ];

  const [sortingValue, setSortingValue] = React.useState(items[0].label);

  const [cardHeaders, setCardHeaders] = React.useState(initialCardHeaders);

  const handleClick = ({ item }: { item: IMenuItem }) => {
    setSortingValue((item as IMenuItemBase).label as string);
    setCardHeaders((value) => value.sort((a, b) => (item.id === 'a' ? a.localeCompare(b) : b.localeCompare(a))));
  };

  return (
    <section className="w-100 d-flex justify-content-center">
      <div className="d-flex gap-m1 justify-content-center flex-column" style={{ maxWidth: '80dvw' }}>
        <div className="d-flex align-items-center justify-content-between">
          <div>
            <strong>1 - 15</strong> of <strong>265</strong> search results
          </div>
          <div className="d-flex flex-column align-items-center">
            <DropdownButton
              floatingOverrides={{ useFloatingOverrides: { placement: 'bottom-end' } }}
              stylesOverrides={{ ulStyles: { ...ulStyles, maxHeight: '242px' } }}
              buttonComponent={(isOpen) => (
                <Button
                  iconBefore="swap_vert"
                  iconAfter={`keyboard_arrow_${isOpen ? 'up' : 'down'}`}
                  theme="tertiary"
                  isSelected={isOpen}
                >
                  {sortingValue}
                </Button>
              )}
              items={items}
              onClick={handleClick}
              size="regular"
            />
          </div>
        </div>
        <div className="d-grid gap-l grid-cols-3">
          {cardHeaders.map((header) => (
            <CardItem header={header} key={header} />
          ))}
        </div>
      </div>
    </section>
  );
};
