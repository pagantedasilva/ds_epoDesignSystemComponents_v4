import React from 'react';
import { Avatar } from '../../Components/Avatar';
import { Badge } from '../../Components/Badge';
import { Footer as CardExample } from '../../Components/Card/storybook/Patterns.cardfooter.docs.stories';
import { PlaygroundLite as TableExample } from '../../Components/Data-table/storybook/_Playground.docs.stories';
import { Footer as PanelExample } from '../../Components/Panel/storybook/ThemeAndLayout.panelfooter.docs.stories copy';
import { PlaygroundLite as ProgressBarExample } from '../../Components/Progress-bar/storybook/_Playground.docs.stories'; /*  */
import { PlaygroundLite as SkeletonExample } from '../../Components/Skeleton/storybook/_Playground.docs.stories';
import { Themes as TagExample } from '../../Components/Tag/storybook/Tag.stories';

export const ShowcaseInformation = () => {
  return (
    <>
      <div className="row mb-m">
        <div className="col">
          <div className="bg p-m border border-light">
            <Avatar name="Manuel Calvo" />
            <span className=" pl-s text-semibold">Manuel Calvo</span>
          </div>
        </div>
        <div className="col">
          <div className="bg p-m mb-m border border-light">
            <Badge>50</Badge>
            <Badge theme="green" className="ml-m">
              1
            </Badge>
            <Badge theme="red" className="ml-m">
              6000
            </Badge>
          </div>
        </div>
      </div>
      <div className="row mb-m">
        <div className="col">
          <div className="bg p-m border border-light">
            {' '}
            <TagExample />
          </div>
        </div>
        <div className="col">
          <div className="bg p-m mb-m border border-light">
            <SkeletonExample height={'80px'} width={'150px'} animation />
          </div>
        </div>
      </div>
      <div className="row mb-m">
        <div className="col">
          <div className="bg p-m border border-light">
            <ProgressBarExample showLabel value={0} />
          </div>
        </div>
        <div className="col"></div>
      </div>
      <div className="row mb-m">
        <div className="col">
          <div className="bg p-m border border-light">{<CardExample />}</div>
        </div>
        <div className="col">
          <div className="bg p-m border border-light">{<PanelExample />}</div>
        </div>
      </div>
      <div className="bg my-m p-m border border-light">
        <TableExample rowsPerPage={3} paginator />
      </div>
    </>
  );
};
