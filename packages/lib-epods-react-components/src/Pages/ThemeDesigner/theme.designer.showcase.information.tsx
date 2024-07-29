import React from 'react';
import { Avatar } from '../../Components/Avatar';
import { Badge } from '../../Components/Badge';
import { Example as CardExample } from '../../Components/Card/storybook/Card.cardfooter.drupal.stories';
import { PlagroundLite as TableExample } from '../../Components/Data-table/storybook/Datatable.pg.stories';
import { Example as PanelExample } from '../../Components/Panel/storybook/Panel.panelfooter.drupal.stories';
import { PlaygroundLite as ProgressBarExample } from '../../Components/Progress-bar/storybook/ProgressBar.pg.stories'; /*  */
import { PlaygroundLite as SkeletonExample } from '../../Components/Skeleton/storybook/Skeleton.pg.stories';
import { Themes as TagExample } from '../../Components/Tag/storybook/Tag.stories';

export const ShowcaseInformation = () => {

    return (<>
        <div className='row mb-m'>
            <div className='col'>
                <div className='bg p-m border border-light'>
                    <Avatar name='Manuel Calvo' />
                    <span className=' pl-s text-semibold'>Manuel Calvo</span>
                </div>
            </div>
            <div className='col'>
                <div className='bg p-m mb-m border border-light'>
                    <Badge>50</Badge>
                    <Badge theme='green' className='ml-m'>
                        1
                    </Badge>
                    <Badge theme='red' className='ml-m'>
                        6000
                    </Badge>
                </div>
            </div>
        </div>
        <div className='row mb-m'>
            <div className='col'>
                <div className='bg p-m border border-light'> <TagExample /></div>
            </div>
            <div className='col'>
                <div className='bg p-m mb-m border border-light'>
                    <SkeletonExample height={'80px'} width={'150px'} animation />
                </div>
            </div>
        </div>
        <div className='row mb-m'>
            <div className='col'>
            <div className='bg p-m border border-light'><ProgressBarExample showLabel /> </div>
            </div>
            <div className='col'>
            </div>
        </div>
        <div className='row mb-m'>
            <div className='col'>
                <div className='bg p-m border border-light'>{<CardExample />}</div>
            </div>
            <div className='col'>
                <div className='bg p-m border border-light'>{<PanelExample />}</div>
            </div>
        </div>
        <div className='bg my-m p-m border border-light'>
            <TableExample rowsPerPage={3} paginator />
        </div>
    </>)
}