import React, { useState } from 'react';
import Fuse from 'fuse.js';
import Highlighter from 'react-highlight-words';

import { Button } from '../../Button';
import { Link } from '../../Link';
import { Badge } from '../../Badge';
import { Card, CardProps } from '../../Card';
import { CardFooter } from '../../Card/view';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Checkbox } from '../../Checkbox';
import { Avatar } from '../../Avatar';
import { MIcon } from '../../Icon';
import { useStyletron } from '../../../Themes';
import { Textarea } from '../../Textarea';
import { Tag } from '../../Tag';
import { FormControl } from '../../Form-control';
import { Input } from '../../Input';
import cars from './testData2.json';

export default {
  title: 'Information/Card',
  component: Card,
  argTypes: {
    icon: { table: { category: 'Theme and layout' } },
    header: { table: { category: 'Content' } },
    headerEllipsis: { table: { category: 'Theme and layout' } },
    hideHeader: { table: { category: 'Theme and layout' } },
    headerBackground: { table: { disable: true } },
    expanded: { table: { disable: true } },
    hideSeparator: { table: { disable: true } },
    children: { table: { category: 'Content' } },
    id: { table: { category: 'Root item properties' } },
    ...getStorybookBaseTableConfig,
  },
  parameters: {
    docs: {
      source: {
        type: '',
      },
      description: {
        component: '',
      },
    },
  },
};

const CustomCardTitle = (
  <div style={{ display: 'flex' }}>
    <div>Card title</div>
    <Badge className="ml-s" theme="grey">
      1
    </Badge>
  </div>
);

export const CardWithPredefinedFilter = ({ ...args }: CardProps) => {
  const no = 6;
  const arr = new Array(no).fill(true, 0, no);
  const [valuePizza, setValuePizza] = useState(arr);
  const [valueBurger, setValueBurger] = useState(arr);
  const [isPizzaHighlighted, setIsPizzaHighlighted] = useState(false);
  const [isBurgerHighlighted, setIsBurgerHighlighted] = useState(false);

  return (
    <div>
      <div style={{ display: 'flex', padding: '8px' }}>
        <div className="h4">Pre-defined filters</div>
        <Badge className="ml-s" theme="grey">
          1 0 1
        </Badge>
      </div>
      <Tag onClick={() => setIsPizzaHighlighted(true)} onActionClick={() => setIsPizzaHighlighted(false)}>
        Highlight pizza
      </Tag>
      <Tag onClick={() => setIsBurgerHighlighted(true)} onActionClick={() => setIsBurgerHighlighted(false)}>
        Highlight burger
      </Tag>
      <div
        style={{
          height: '300px',
          width: '600px',
          margin: '0 auto',
          padding: '16px',
          border: '1px solid #f2f2f2',
        }}
      >
        <Card
          expanded
          header={CustomCardTitle}
          icon={<MIcon className="mr-s" aria-hidden="true" icon="mode_edit"></MIcon>}
          {...args}
        >
          <div style={{ display: 'flex', padding: '8px' }} className="mb-s">
            <div className="h4">Pre-defined filters</div>
            <Badge className="ml-s" theme="grey">
              {isPizzaHighlighted ? (
                isBurgerHighlighted ? (
                  <span>{valuePizza.length + valueBurger.length}</span>
                ) : (
                  <span>{valuePizza.length}</span>
                )
              ) : isBurgerHighlighted ? (
                <span>{valueBurger.length}</span>
              ) : (
                '0'
              )}
            </Badge>
          </div>
          {arr.map((_, index) => (
            <div key={index}>
              <div key={index}>
                <Checkbox
                  aria-label="Checkbox label"
                  data-attr="custom attr"
                  className={`test-class mb-xs`}
                  id={`burguer-test-id-${index}`}
                  name={`test-name-${index}`}
                  checked={valuePizza[index]}
                  onChange={(e: any) => {
                    const newArr = [...valuePizza.slice(0, index), e.target.checked, ...valuePizza.slice(index + 1)];
                    setValuePizza(newArr);
                  }}
                >
                  <div className={`${isPizzaHighlighted && 'font-weight-bolder'}`}>Pizza {index + 1}</div>
                </Checkbox>
              </div>
              <div key={index}>
                <Checkbox
                  aria-label="Checkbox label"
                  data-attr="custom attr"
                  className={`test-class mb-xs`}
                  id={`pizza-test-id-${index}`}
                  name={`test-name-${index}`}
                  checked={valueBurger[index]}
                  onChange={(e: any) => {
                    const newArr = [...valueBurger.slice(0, index), e.target.checked, ...valueBurger.slice(index + 1)];
                    setValueBurger(newArr);
                  }}
                >
                  <div className={`${isBurgerHighlighted && 'font-weight-bolder'}`}>Burger {index + 1}</div>
                </Checkbox>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};

export const CardWithFilter = ({ ...args }: CardProps) => {
  const [checkedCars, setCheckedCars] = useState<any>(cars);
  const [query, setQuery] = useState('');

  const options = {
    includeScore: true,
    keys: ['brand', 'model', 'type', 'year'],
  };

  const fuse = new Fuse(cars, options);

  const results = fuse.search(query);
  const carResults = query ? results.map((result) => result.item) : cars;

  function handleOnSearch({ currentTarget = {} }: any) {
    const { value } = currentTarget;
    setQuery(value);
  }

  return (
    <div>
      <div style={{ display: 'flex', padding: '8px' }}>
        <div className="h4">Use the</div>
        <Badge className="ml-s mr-s" theme="grey">
          Search
        </Badge>
        <div className="h4">to filter data</div>
      </div>
      <div
        style={{
          height: '600px',
          width: '600px',
          margin: '0 auto',
          padding: '16px',
          border: '1px solid #f2f2f2',
        }}
      >
        <Card
          expanded
          header={
            <div style={{ display: 'flex' }}>
              <div>Car guide</div>
              <Badge className="ml-s" theme="grey">
                1 0 1
              </Badge>
            </div>
          }
          icon={<MIcon className="mr-s" aria-hidden="true" icon="mode_edit"></MIcon>}
          {...args}
        >
          <Input
            placeholder="Search"
            aria-label="Search input"
            onChange={handleOnSearch}
            iconBefore="search"
            clearable
            value={query}
            className="mb-m"
          />
          <div style={{ display: 'flex', padding: '8px' }} className="mb-s">
            <div className="h4">Pre-defined filters</div>
            <Badge className="ml-s" theme="grey">
              {carResults.length}
            </Badge>
          </div>
          <div style={{ backgroundColor: 'var(--epods--color-brand-grey)', padding: '16px' }}>
            {carResults.map((car, index) => (
              <div key={index}>
                <Checkbox
                  aria-label="Checkbox label"
                  data-attr="custom attr"
                  className={`test-class mb-m`}
                  id={`test-id-${index}`}
                  name={`test-name-${index}`}
                  checked={car.value}
                  onChange={(e: any) => {
                    const target = e.target as HTMLInputElement;
                    const newArr = [...checkedCars.slice(0, index), target.checked, ...checkedCars.slice(index + 1)];
                    setCheckedCars(newArr);
                  }}
                >
                  <div>
                    <span>{car.brand}, </span>
                    <span>{car.model}, </span>
                    <span>{car.type}, </span>
                    <span>{car.year}</span>
                  </div>
                </Checkbox>
              </div>
            ))}
          </div>
        </Card>
        <pre className="mt-xl">
          <div>Search results score</div>
          {results.map((res) => {
            return <div>{Number(res.score)}</div>;
          })}
        </pre>
      </div>
    </div>
  );
};

export const CardWithHighlightFilter = ({ ...args }: CardProps) => {
  const [checkedCars, setCheckedCars] = useState<any>(cars);
  const [query, setQuery] = useState('');

  function handleOnSearch({ currentTarget = {} }: any) {
    const { value } = currentTarget;
    setQuery(value);
  }

  return (
    <div>
      <div style={{ display: 'flex', padding: '8px' }}>
        <div className="h4">Use the</div>
        <Badge className="ml-s mr-s" theme="grey">
          Search
        </Badge>
        <div className="h4">to highlight the search data</div>
      </div>
      <div
        style={{
          height: '600px',
          width: '600px',
          margin: '0 auto',
          padding: '16px',
          border: '1px solid #f2f2f2',
        }}
      >
        <Card
          expanded
          header={
            <div style={{ display: 'flex' }}>
              <div>Car guide</div>
              <Badge className="ml-s" theme="grey">
                1 0 1
              </Badge>
            </div>
          }
          icon={<MIcon className="mr-s" aria-hidden="true" icon="mode_edit"></MIcon>}
          {...args}
        >
          <Input
            placeholder="Search"
            aria-label="Search input"
            onChange={handleOnSearch}
            iconBefore="search"
            clearable
            value={query}
            className="mb-m"
          />
          <div style={{ backgroundColor: 'var(--epods--color-brand-grey)', padding: '16px' }}>
            {cars.map((car, index) => {
              const concatCarString = `${car.brand} ${car.model} ${car.type} ${car.year}`;
              return (
                <div key={index}>
                  <Checkbox
                    aria-label="Checkbox label"
                    data-attr="custom attr"
                    className={`test-class mb-m`}
                    id={`test-id-${index}`}
                    name={`test-name-${index}`}
                    checked={car.value}
                    onChange={(e: any) => {
                      const target = e.target as HTMLInputElement;
                      const newArr = [...checkedCars.slice(0, index), target.checked, ...checkedCars.slice(index + 1)];
                      setCheckedCars(newArr);
                    }}
                  >
                    <div>
                      <Highlighter
                        highlightClassName="font-weight-bolder"
                        searchWords={[query]}
                        autoEscape={true}
                        textToHighlight={concatCarString}
                      />
                    </div>
                  </Checkbox>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
};
