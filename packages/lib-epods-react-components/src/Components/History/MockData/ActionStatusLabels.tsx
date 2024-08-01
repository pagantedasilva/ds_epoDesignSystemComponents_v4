const labels = {
  cancelled: {
    label: 'Cancelled',
    icon: 'cancel',
    color: 'var(--epods--color-red-900)',
  },
  recirculated: {
    label: 'Recirculated',
    icon: 'directions',
    color: 'var(--epods--color-grey-950)',
  },
  sent_back: {
    label: 'Sent back',
    icon: 'arrow_back',
    color: 'var(--epods--color-red-900)',
  },
  assigned: {
    label: 'Assigned',
    icon: 'assignment',
    color: 'var(--epods--color-bluegrey-500)',
  },
  approved: {
    label: 'Approved',
    icon: 'check',
    color: 'var(--epods--color-green-800)',
  },
  signed_off: {
    label: 'Signed-Off',
    icon: 'check',
    color: 'var(--epods--color-green-800)',
  },
  selected_for_audit: {
    label: 'Selected for Audit',
    icon: 'sampling_pool',
    color: 'var(--epods--color-grey-950)',
  },
  released_to_FO: {
    label: 'Released to FO',
    icon: 'arrow_forward',
    color: 'var(--epods--color-green-800)',
  },
  completed: {
    label: 'Completed',
    icon: 'check_circle',
    color: 'var(--epods--color-green-800)',
  },
  pending: {
    label: 'Pending',
    icon: 'pending',
    color: 'var(--epods--color-blue-a-700)',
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
    color: 'var(--epods--color-grey-950)',
  },
  selected_as_CASE: {
    label: 'Selected as CASE',
    icon: 'sampling_pool',
    color: 'var(--epods--color-grey-950)',
  },
  selected_as_CASE_sample: {
    label: 'Selected as CASE Sample',
    icon: 'sampling_pool',
    color: 'var(--epods--color-grey-950)',
  },
  sent_to_LM: {
    label: 'Sent to LM',
    icon: 'arrow_forward',
    color: 'var(--epods--color-grey-950)',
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
    CANCELLED: labels.cancelled,
  },
};

export default TaskKeys;
