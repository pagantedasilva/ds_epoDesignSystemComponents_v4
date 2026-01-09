import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { Implode } from '@epo/epods-react-components/lib/Components/Implode';
import { LocationOn } from '@epo/epods-svg-icons/lib/Icons/LocationOn';
import React from 'react';
import { Card, CardImage } from '..';
import { CategoryLabel } from '../../CategoryLabel';

export default {
  title: 'Information/Card/Variants',
  component: Card,
};

export const JobVacancies = () => {
  return (
    <Card shadow={false}>
      <CardImage noImage>
        <div className="pt-m">
          <CategoryLabel>Job vacancies</CategoryLabel>
        </div>
      </CardImage>
      <div className="mt-s d-flex flex-column gap-s">
        <div className=" c5s text-ds text-semibold">19.11.2023</div>
        <h5 className="my-0">Team Managers Patent Examination</h5>
        <Implode
          separator={<MIcon icon="dot_view" size="11px" />}
          className="flex-wrap"
          listClassName="flex-wrap text-semibold c5s"
        >
          <div>DG1</div>
          <div className="d-flex align-items-center text-nowrap">
            <LocationOn className="mr-xxxs" size="16px" />
            The Hague
          </div>
          <div className="d-flex align-items-center text-nowrap">
            <LocationOn className="mr-xxxs" size="16px" />
            Munich
          </div>
          <div>Job group 6</div>
          <div>Call for interest</div>
          <div>Closure 04.10.2020</div>
        </Implode>
        <p className="my-0 display-card">
          The EPO published its Annual Review 2022 today. The publication highlights a year of rapid transformatio...
        </p>
      </div>
    </Card>
  );
};
