export const finalSkills = [
  {
    id: 'props-state',
    title: 'Props vs state',
    summary: 'Props come from a parent component. State belongs inside the component and changes over time.',
    example: 'Use props for profile.name. Use state for count, input text, selected tab, or fetched data.',
  },
  {
    id: 'reuse',
    title: 'Component reuse',
    summary: 'Reusable components receive data through props so the same UI can work in many places.',
    example: '<SkillCard title="API fetching" status="Ready" />',
  },
  {
    id: 'forms',
    title: 'Controlled forms',
    summary: 'A controlled input stores its value in React state and updates state with onChange.',
    example: 'value={name} onChange={(event) => setName(event.target.value)}',
  },
  {
    id: 'api',
    title: 'API fetching',
    summary: 'Fetch API data inside useEffect, then render loading, error, empty, and success states.',
    example: 'useEffect(() => { fetchUsers() }, [])',
  },
  {
    id: 'routing',
    title: 'Basic routing',
    summary: 'React Router lets your app show different pages without reloading the browser.',
    example: '<NavLink to="/dashboard">Dashboard</NavLink>',
  },
]
