import { ButtonGroup } from '../../Button-group';
import { Button, ButtonProps } from '../../Button';
import { Tabs } from '..';
import { Tab, EpoType as TabProps } from '../../Tab';
import React from 'react';
import { Alignment, TItem } from '../types';
import { paddingSize } from '../../../Utilities/utils/Theming';

export default {
  title: 'Navigation/Tabs/Patterns/Alignment',
  component: Tabs,
};

const isValidChildren = (items: TItem[] | JSX.Element[]): items is JSX.Element[] =>
  items.every((item) => React.isValidElement(item));

const AlignmentButton = React.forwardRef<
  HTMLButtonElement,
  ButtonProps & { alignment?: Alignment; desiredAlignment: Alignment; setAlignment: (param: Alignment) => void }
>((props, ref) => {
  const { alignment, setAlignment, desiredAlignment, ...rest } = props;

  return (
    <Button
      {...rest}
      ref={ref}
      onClick={() => {
        setAlignment(desiredAlignment);
      }}
      isSelected={alignment === desiredAlignment}
    >
      {desiredAlignment?.charAt(0).toUpperCase() + desiredAlignment.slice(1)}
    </Button>
  );
});

const tabsItems: TItem[] = Array.from({ length: 4 }).map((_, index) => ({
  title: `Tab ${index}`,
  value: index.toString(),
  content: `Content for Tab ${index}`,
}));

const SampleTabs = ({ items }: { items: TItem[] | JSX.Element[] }) => {
  const [alignment, setAlignment] = React.useState<Alignment>('center');

  const isChildren = isValidChildren(items);

  const paddingOverrides: TabProps['overrides'] = {
    Tab: {
      style: paddingSize('var(--epods--tab-padding-y)', '0 !important', 'var(--epods--tab-padding-y)', '0 !important'),
    },
  };

  return (
    <div className="p-l d-flex flex-column gap-m">
      <ButtonGroup theme="secondary">
        <AlignmentButton alignment={alignment} desiredAlignment="left" setAlignment={setAlignment} />
        <AlignmentButton alignment={alignment} desiredAlignment="center" setAlignment={setAlignment} />
      </ButtonGroup>
      <Tabs key={alignment} tabsAlignment={alignment} {...(!isChildren && { items })}>
        {isChildren &&
          items.map((item) => React.cloneElement(item, { overrides: alignment === 'left' && paddingOverrides }))}
      </Tabs>
    </div>
  );
};

export const TabsAlignment = () => <SampleTabs items={tabsItems} />;

export const TabsAlignmentWithChildren = () => {
  const items = tabsItems.map(({ title, value, content }) => (
    <Tab title={title} key={value}>
      {content}
    </Tab>
  ));

  return <SampleTabs items={items} />;
};
