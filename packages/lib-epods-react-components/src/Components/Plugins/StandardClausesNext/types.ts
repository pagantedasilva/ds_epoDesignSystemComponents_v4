import { ReactNode } from 'react';
import { StandardClause, StandardClauseItems } from '../StandardClauses/types';

type StandardClausesContentPropsNext = Omit<StandardClausesDialogPropsNext, 'openModal' | 'mountNode'>;

type StandardClausesDialogPropsNext = {
  openModal: boolean;
  handleClose: () => void;
  handleSave: (text: string, clauses?: StandardClauseItems[]) => void;
  standardCauses: StandardClause[];
  mountNode?: ReactNode;
};

export type { StandardClausesDialogPropsNext, StandardClausesContentPropsNext };
