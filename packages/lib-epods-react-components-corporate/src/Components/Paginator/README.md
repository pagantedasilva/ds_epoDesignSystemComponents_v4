# Paginator Component

The `Paginator` component is used to provide navigation controls for paginated data. It displays page numbers, navigation buttons, and other elements that help users interact with large datasets split into multiple pages.

## Props

| Prop             | Type                              | Default | Description                                                                 |
| ---------------- | --------------------------------- | ------- | --------------------------------------------------------------------------- |
| `totalRecords`   | `number`                          | `0`     | Total number of records available. Determines how many pages are displayed. |
| `rows`           | `number`                          | `0`     | Number of rows per page.                                                    |
| `page`           | `number`                          | `0`     | Current page index (zero-based).                                            |
| `first`          | `number`                          | `0`     | Index of the first record of the current page.                              |
| `onPageChange`   | `(event: PaginatorEvent) => void` | —       | Callback that is invoked when the page is changed.                          |
| `setCurrentPage` | `(page: number) => void`          | —       | External setter for managing current page in controlled components.         |
| `setCustomFirst` | `(first: number) => void`         | —       | External setter to override the default `first` value.                      |

> Note. For the full list of available props and configuration details, refer to the official documentation: [PrimeReact Paginator API](https://primereact.org/paginator/#api.Paginator)

## Usage Example

```tsx
import { Paginator } from '@epo/epods-react-components-corporate/lib/Components/Paginator';

const MyPaginatedComponent = () => {
  const [page, setPage] = useState(0);
  const totalRecords = 10;
  const rows = 10;

  const handlePageChange = (e) => {
    setPage(e.page);
  };

  return <Paginator totalRecords={totalRecords} rows={rows} page={page} onPageChange={handlePageChange} />;
};
```
