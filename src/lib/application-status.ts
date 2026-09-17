export const APPLICATION_STATUS_CONFIG: Record<
  string,
  { label: string; bg: string; text: string; border: string; desc: string }
> = {
  applied: {
    label: 'Applied',
    bg: 'bg-emerald-50',
    text: 'text-emerald-800',
    border: 'border-emerald-200',
    desc: 'Application submitted to employer',
  },
  viewed: {
    label: 'Viewed',
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200',
    desc: 'Employer has reviewed your application',
  },
  shortlisted: {
    label: 'Shortlisted 🎉',
    bg: 'bg-purple-50',
    text: 'text-purple-800',
    border: 'border-purple-200',
    desc: 'Selected for interview / next round',
  },
  rejected: {
    label: 'Not Selected',
    bg: 'bg-rose-50',
    text: 'text-rose-800',
    border: 'border-rose-200',
    desc: 'Employer has closed this application',
  },
  hired: {
    label: 'Hired! 🚀',
    bg: 'bg-emerald-50',
    text: 'text-emerald-800',
    border: 'border-emerald-200',
    desc: 'Congratulations! Job offer extended',
  },
};
