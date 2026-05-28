import React from 'react';
import { TMegaMenuItem } from '../types';
import { useStyletron } from 'styletron-react';
import { ListItem } from '../../ListItem';
import { Truncated } from '@epo/epods-react-components/lib/Components/Typography';

export const InFocus = () => {
  const [css] = useStyletron();

  const items = [
    {
      title: 'Patent insight report on assistive robotics for people with special need',
      description: (
        <Truncated truncate={3} styles="C5s">
          Inventions for assistive robotics increased more than 20-fold in just two decades
        </Truncated>
      ),
      image: <img src="https://picsum.photos/180/100" />,
      simpleIcon: 'navigate_next',
    },
    {
      title: 'HTB Conference',
      description: (
        <Truncated truncate={3} styles="C5s">
          High-growth technology business (HTB) conference (15.03.2024)
        </Truncated>
      ),
      image: <img src="https://picsum.photos/180/100" />,
      simpleIcon: 'navigate_next',
    },
    {
      title: 'Filing options',
      description: (
        <Truncated truncate={3} styles="C5s">
          There are a number of options for filing European patent applications.
        </Truncated>
      ),
      image: <img src="https://picsum.photos/180/100" />,
      simpleIcon: 'navigate_next',
    },
  ];

  const inFocusStyle = css({
    backgroundColor: 'var(--epods--color-corporate-cool-grey-94)',
    paddingTop: 'var(--epods--space-inset-xl2)',
    paddingRight: 'var(--epods--space-inset-l)',
    paddingBottom: 'var(--epods--space-inset-xl2)',
  });

  return (
    <div className={`pl-m2 d-flex flex-column ${inFocusStyle}`}>
      <h5 className="m-0">In focus:</h5>
      <div>
        {items.map((item, index) => {
          return (
            <React.Fragment key={item.title}>
              <a
                href="#"
                aria-label={item.title}
                className={css({
                  display: 'block',
                  textDecoration: 'none',
                  color: 'inherit',
                })}
              >
                <ListItem
                  title={item.title}
                  description={item.description}
                  image={item.image}
                  simpleIcon={item.simpleIcon}
                  className={`border-0 m-0 py-m ${css({
                    cursor: 'pointer',
                  })}`}
                  mainContentClassName="align-self-center"
                  imageClassName={css({
                    height: '100px !important',
                  })}
                  rootClassName="align-items-center"
                />
              </a>
              {index < items.length - 1 && <hr className="m-0 border-0 border-top" />}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export const itemsLevel3: TMegaMenuItem[] = [
  {
    id: 1,
    label: 'Technical Information',
    link: 'javascript:void(0)',
    subItems: [
      { id: 11, label: 'Technical Information Overview', link: 'javascript:void(0)' },
      {
        id: 12,
        label: 'Espacenet - patent search',
        link: 'javascript:void(0)',
        subItems: [
          { id: 131, label: 'Espacenet Overview', link: 'javascript:void(0)' },
          { id: 132, label: 'National patent office databases', link: 'javascript:void(0)' },
          { id: 133, label: 'Global Patent Index (GPI)', link: 'javascript:void(0)' },
          { id: 134, label: 'Release notes', link: 'javascript:void(0)' },
        ],
      },
      { id: 13, label: 'European Publication Server', link: 'javascript:void(0)' },
      { id: 14, label: 'EP full-text search', link: 'javascript:void(0)' },
      { id: 15, label: 'Bibliographic coverage in Espacenet and OPS', link: 'javascript:void(0)' },
      { id: 16, label: 'Full-text coverage in Espacenet', link: 'javascript:void(0)' },
    ],
  },
  {
    id: 2,
    label: 'Legal information',
    link: 'javascript:void(0)',
    subItems: [
      { id: 21, label: 'Overview', link: 'javascript:void(0)' },
      { id: 22, label: 'European Patent Register', link: 'javascript:void(0)' },
      { id: 23, label: 'European Patent Bulletin', link: 'javascript:void(0)' },
      { id: 24, label: 'European Case Law Identifier sitemap', link: 'javascript:void(0)' },
      { id: 25, label: 'Third-party observations', link: 'javascript:void(0)' },
    ],
  },
  {
    id: 3,
    label: 'Business information',
    link: 'javascript:void(0)',
    subItems: [
      { id: 31, label: 'Overview', link: 'javascript:void(0)' },
      { id: 32, label: 'PATSTAT', link: 'javascript:void(0)' },
      { id: 33, label: 'IPscore', link: 'javascript:void(0)' },
      { id: 34, label: 'Technology insight reports', link: 'javascript:void(0)' },
    ],
  },
  {
    id: 4,
    label: 'Data',
    link: 'javascript:void(0)',
    subItems: [
      { id: 41, label: 'Overview', link: 'javascript:void(0)' },
      { id: 42, label: 'Technology Intelligence Platform', link: 'javascript:void(0)' },
      { id: 43, label: 'Linked open EP data', link: 'javascript:void(0)' },
      { id: 44, label: 'Bulk data sets', link: 'javascript:void(0)' },
      { id: 45, label: 'Web services', link: 'javascript:void(0)' },
      { id: 46, label: 'Coverage, codes and statistics', link: 'javascript:void(0)' },
    ],
  },
  {
    id: 5,
    label: 'Helpful resources',
    link: 'javascript:void(0)',
    subItems: [
      { id: 51, label: 'Overview', link: 'javascript:void(0)' },
      { id: 52, label: 'First time here?', link: 'javascript:void(0)' },
      { id: 53, label: 'Asian patent information', link: 'javascript:void(0)' },
      { id: 54, label: 'Patent information centres', link: 'javascript:void(0)' },
      { id: 55, label: 'Patent Translate', link: 'javascript:void(0)' },
      { id: 56, label: 'Patent Knowledge News', link: 'javascript:void(0)' },
      { id: 57, label: 'Business and statistics', link: 'javascript:void(0)' },
      { id: 58, label: 'Unitary Patent information in patent knowledge', link: 'javascript:void(0)' },
    ],
  },
];

export const itemsLevel2: TMegaMenuItem[] = [
  {
    id: 1,
    label: 'Technical Information',
    link: 'javascript:void(0)',
    subItems: [
      { id: 12, label: 'Technical Information Overview', link: 'javascript:void(0)' },
      { id: 13, label: 'Espacenet - patent search', link: 'javascript:void(0)' },
      { id: 14, label: 'European Publication Server', link: 'javascript:void(0)' },
      { id: 15, label: 'EP full-text search', link: 'javascript:void(0)' },
      { id: 16, label: 'Bibliographic coverage in Espacenet and OPS', link: 'javascript:void(0)' },
      { id: 17, label: 'Full-text coverage in Espacenet', link: 'javascript:void(0)' },
    ],
  },
  {
    id: 2,
    label: 'Legal information',
    link: 'javascript:void(0)',
    subItems: [
      { id: 21, label: 'Overview', link: 'javascript:void(0)' },
      { id: 22, label: 'European Patent Register', link: 'javascript:void(0)' },
      { id: 23, label: 'European Patent Bulletin', link: 'javascript:void(0)' },
      { id: 24, label: 'European Case Law Identifier sitemap', link: 'javascript:void(0)' },
      { id: 25, label: 'Third-party observations', link: 'javascript:void(0)' },
    ],
  },
  {
    id: 3,
    label: 'Business information',
    link: 'javascript:void(0)',
    subItems: [
      { id: 31, label: 'Overview', link: 'javascript:void(0)' },
      { id: 32, label: 'PATSTAT', link: 'javascript:void(0)' },
      { id: 33, label: 'IPscore', link: 'javascript:void(0)' },
      { id: 34, label: 'Technology insight reports', link: 'javascript:void(0)' },
    ],
  },
  {
    id: 4,
    label: 'Data',
    link: 'javascript:void(0)',
    subItems: [
      { id: 41, label: 'Overview', link: 'javascript:void(0)' },
      { id: 42, label: 'Technology Intelligence Platform', link: 'javascript:void(0)' },
      { id: 43, label: 'Linked open EP data', link: 'javascript:void(0)' },
      { id: 44, label: 'Bulk data sets', link: 'javascript:void(0)' },
      { id: 45, label: 'Web services', link: 'javascript:void(0)' },
      { id: 46, label: 'Coverage, codes and statistics', link: 'javascript:void(0)' },
    ],
  },
  {
    id: 5,
    label: 'Helpful resources',
    link: 'javascript:void(0)',
    subItems: [
      { id: 51, label: 'Overview', link: 'javascript:void(0)' },
      { id: 52, label: 'First time here?', link: 'javascript:void(0)' },
      { id: 53, label: 'Asian patent information', link: 'javascript:void(0)' },
      { id: 54, label: 'Patent information centres', link: 'javascript:void(0)' },
      { id: 55, label: 'Patent Translate', link: 'javascript:void(0)' },
      { id: 56, label: 'Patent Knowledge News', link: 'javascript:void(0)' },
      { id: 57, label: 'Business and statistics', link: 'javascript:void(0)' },
      { id: 58, label: 'Unitary Patent information in patent knowledge', link: 'javascript:void(0)' },
    ],
  },
];
