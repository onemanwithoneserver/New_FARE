export interface TeamGapRow {
  name: string
  role: string
  pattern: string
  reason: string
  fix: string
}

export const gapContent = {
  titleLead: 'Not one training for all. ',
  titleAccent: 'One fix for each.',
  intro: 'We find the pattern, then the reason behind it. Each person gets a fix that fits.',
  headers: ['Person', 'Pattern', 'Reason', 'Fix'],
  rows: [
    {
      name: 'Sneha Reddy',
      role: 'Telecaller',
      pattern: 'Calls once, then forgets',
      reason: 'No fixed time for follow-up',
      fix: 'Daily habits',
    },
    {
      name: 'Praveen Kumar',
      role: 'Sales Executive',
      pattern: 'Buyers go quiet after the visit',
      reason: 'Can’t explain the location',
      fix: 'Location quiz',
    },
    {
      name: 'Karthik Naidu',
      role: 'Senior Sales Executive',
      pattern: '“I will check and tell you”',
      reason: 'Not sure about approvals',
      fix: 'Short course',
    },
    {
      name: 'Harika Varma',
      role: 'Team Leader',
      pattern: 'Gives a discount early',
      reason: 'Hears “costly” as a no',
      fix: '1:1 mentoring',
    },
  ] satisfies TeamGapRow[],
  footnote: 'Sample names',
}
