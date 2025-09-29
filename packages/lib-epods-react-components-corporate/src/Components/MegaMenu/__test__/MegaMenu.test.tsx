import { getDeepLevel } from '../utils';

describe('MegaMenu component', () => {
  describe('getDeepLevel function', () => {
    test('returns level when items have no level', () => {
      const items = [];

      const level = getDeepLevel(items);
      expect(level).toBe(0);
    });

    test('returns level when items has one level', () => {
      const items = [
        { id: 1, label: 'Technical information', link: 'http://go.go.technical' },
        { id: 2, label: 'Legal information', link: 'http://go.go.legal' },
        { id: 3, label: 'Business information', link: 'http://go.go.business' },
        { id: 4, label: 'Data', link: 'http://go.go.data' },
        { id: 5, label: 'Help resources', link: 'http://go.go.help' },
      ];

      const level = getDeepLevel(items);
      expect(level).toBe(1);
    });

    test('returns level when items has two levels', () => {
      const items = [
        {
          id: 1,
          label: 'Technical Information',
          link: 'http://go.go.technical',
          subItems: [
            { id: 12, label: 'Technical Information Overview', link: 'http://go.go.technical' },
            { id: 13, label: 'Espacenet - patent search', link: 'http://go.go.espacenet' },
            { id: 14, label: 'European Publication Server', link: 'http://go.go.publocationserver' },
            { id: 15, label: 'EP full-text search', link: 'http://go.go.full-search' },
            { id: 16, label: 'Bibliographic coverage in Espacenet and OPS', link: 'http://go.go.bibliographic' },
            { id: 17, label: 'Full-text coverage in Espacenet', link: 'http://go.go.full-text.coverage' },
          ],
        },
      ];

      const level = getDeepLevel(items);
      expect(level).toBe(2);
    });
  });
});
