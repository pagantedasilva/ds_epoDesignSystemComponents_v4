import { ReactNode } from 'react';

type StandardClause = {
  name: string;
  clauses: StandardClauseItems[];
  isOpen: boolean;
};

type StandardClauseItems = {
  id: string;
  category?: string;
  title: string;
  description: string;
  isDisabled?: boolean;
};

type StandardClausesContentProps = Omit<StandardClausesDialogProps, 'openModal' | 'mountNode'>;

type StandardClausesDialogProps = {
  openModal: boolean;
  handleClose: () => void;
  handleSave: (text: string, clause?: StandardClauseItems[]) => void;
  standardCauses: StandardClause[];
  mountNode?: ReactNode;
};

export type { StandardClausesDialogProps, StandardClause, StandardClauseItems, StandardClausesContentProps };
