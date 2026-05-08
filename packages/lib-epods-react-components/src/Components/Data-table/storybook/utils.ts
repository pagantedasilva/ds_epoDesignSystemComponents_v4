import { EditData } from './mockData/exampleData';
export type Columns = {
  field: string;
  header: string;
};

export const parseDate = (date: string): Date | null => {
  if (!date) return null;
  const match = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(date);
  if (!match) return null;
  const [, dd, mm, yyyy] = match;
  const formatted = new Date(Number(yyyy), Number(mm) - 1, Number(dd));

  if (
    formatted.getFullYear() !== Number(yyyy) ||
    formatted.getMonth() !== Number(mm) - 1 ||
    formatted.getDate() !== Number(dd)
  ) {
    return null;
  }
  return formatted;
};

export const isPositiveInteger = (val: EditData) => {
  let str = String(val);
  str = str.trim();
  if (!str) {
    return false;
  }
  str = str.replace(/^0+/, '') || '0';
  let n = Math.floor(Number(str));
  return n !== Infinity && String(n) === str && n >= 0;
};
