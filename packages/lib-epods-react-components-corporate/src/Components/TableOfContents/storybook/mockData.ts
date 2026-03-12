import { TreeNode } from '../types';

export const DATA: TreeNode[] = [
  {
    id: 'epc',
    label: 'European Patent Convention',
    url: '/docs/epc',
    children: [
      {
        id: 'part-1',
        label: 'Part I – General and institutional provisions',
        url: '/docs/part-1',
        children: [
          {
            id: 'ch-1',
            label: 'Chapter I – General provisions',
            url: '/docs/ch-1',
          },
          {
            id: 'ch-2',
            label: 'Chapter II – The European Patent Organisation',
            url: '/docs/ch-2',
          },
        ],
      },
      {
        id: 'part-2',
        label: 'Part II – Substantive patent law',
        url: '/docs/part-2',
        children: [
          {
            id: 'ch-3',
            label: 'Chapter I – Patentability',
            url: '/docs/ch-3',
          },
          {
            id: 'ch-4',
            label: 'Chapter II – Effects of the European patent',
            url: '/docs/ch-4',
          },
          {
            id: 'ch-5',
            label: 'Chapter III – Rights conferred by a European patent',
            url: '/docs/ch-5',
          },
        ],
      },
      {
        id: 'part-3',
        label: 'Part III – European patent application',
        url: '/docs/part-3',
        children: [
          {
            id: 'ch-6',
            label: 'Chapter I – Filing and requirements',
            url: '/docs/ch-6',
          },
          {
            id: 'ch-7',
            label: 'Chapter II – Priority',
            url: '/docs/ch-7',
          },
          {
            id: 'ch-8',
            label: 'Chapter III – Examination',
            url: '/docs/ch-8',
          },
        ],
      },
      {
        id: 'part-4',
        label: 'Part IV – Procedure up to grant',
        url: '/docs/part-4',
        children: [
          {
            id: 'ch-9',
            label: 'Chapter I – Formalities examination',
            url: '/docs/ch-9',
          },
          {
            id: 'ch-10',
            label: 'Chapter II – Search',
            url: '/docs/ch-10',
          },
        ],
      },
    ],
  },
  {
    id: 'pct',
    label: 'Patent Cooperation Treaty (PCT)',
    url: '/docs/pct',
    children: [
      {
        id: 'pct-part-1',
        label: 'Part I – International application and search',
        url: '/docs/pct-part-1',
        children: [
          {
            id: 'pct-ch-1',
            label: 'Chapter I – International application',
            url: '/docs/pct-ch-1',
          },
          {
            id: 'pct-ch-2',
            label: 'Chapter II – International search',
            url: '/docs/pct-ch-2',
          },
        ],
      },
      {
        id: 'pct-part-2',
        label: 'Part II – International preliminary examination',
        url: '/docs/pct-part-2',
        children: [
          {
            id: 'pct-ch-3',
            label: 'Chapter I – Demand and examination',
            url: '/docs/pct-ch-3',
          },
        ],
      },
    ],
  },
];
