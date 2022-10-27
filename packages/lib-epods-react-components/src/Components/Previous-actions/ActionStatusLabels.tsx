import { theme } from '../../styles/theme';

const colors = theme.epo.colors;

const labels = {
  cancelled: {
    label: 'Cancelled',
    icon: 'cancel',
    color: colors.corporateRed,
  },
  recirculated: {
    label: 'Recirculated',
    icon: 'directions',
    color: colors.grey[950],
  },
  sent_back: {
    label: 'Sent back',
    icon: 'arrow_back',
    color: colors.corporateRed,
  },
  assigned: {
    label: 'Assigned',
    icon: 'assignment',
    color: colors.brandBlue,
  },
  approved: {
    label: 'Approved',
    icon: 'check',
    color: colors.corporateGreen,
  },
  signed_off: {
    label: 'Signed-Off',
    icon: 'check',
    color: colors.corporateGreen,
  },
  selected_for_audit: {
    label: 'Selected for Audit',
    icon: 'sampling_pool',
    color: colors.grey[950],
  },
  released_to_FO: {
    label: 'Released to FO',
    icon: 'arrow_forward',
    color: colors.corporateGreen,
  },
  completed: {
    label: 'Completed',
    icon: 'check_circle',
    color: colors.corporateGreen,
  },
  pending: {
    label: 'Pending',
    icon: 'pending',
    color: colors.primary,
  },
  checks_done: {
    label: 'Checks done',
    icon: '',
    color: '',
  },
  warnings_overridden: {
    label: 'Warnings overridden',
    icon: '',
    color: '',
  },
  decision_submitted: {
    label: 'Decision submitted',
    icon: '',
    color: '',
  },
  closed: {
    label: 'Closed',
    icon: '',
    color: '',
  },
  task_left: {
    label: 'Task left',
    icon: '',
    color: '',
  },
  DQA_timer: {
    label: 'DQA Timer',
    icon: 'timer',
    color: colors.grey[950],
  },
  selected_as_CASE: {
    label: 'Selected as CASE',
    icon: 'sampling_pool',
    color: colors.grey[950],
  },
  selected_as_CASE_sample: {
    label: 'Selected as CASE Sample',
    icon: 'sampling_pool',
    color: colors.grey[950],
  },
  sent_to_LM: {
    label: 'Sent to LM',
    icon: 'arrow_forward',
    color: colors.grey[950],
  },
  sent_to_finance: {
    label: 'Sent to Finance',
    icon: '',
    color: '',
  },
};

// TODO: TaskKey value should come from backend
const TaskKeys = {
  Default: {
    formKey: 'default',
    HOLD: labels.pending,
    BACK: labels.sent_back,
    SEND: labels.completed,
  },
};

export default TaskKeys;
