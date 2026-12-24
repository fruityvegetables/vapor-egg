export type Project = {
  title: string
  repo: string
  description: string
  stack: string[]
  detail: string
}

export const projects: Project[] = [
  {
    title: 'Calculus Prep',
    repo: 'calculus-prep',
    description: 'I built a diagnostic that shows returning students where to start reviewing math without retaking an entire course.',
    stack: ['Python', 'Streamlit', 'SymPy'],
    detail: 'I use SymPy to check whether two expressions simplify to the same value, so students can give equivalent answers in different forms.',
  },
  {
    title: 'Wilderness Bingo',
    repo: 'wildy-bingo',
    description: 'I gave Old School RuneScape event hosts a live view of every bingo board so they can follow the match without asking players for updates.',
    stack: ['React', 'Supabase', 'PostgreSQL', 'Vite'],
    detail: 'I lock the board layout when the match starts and use Supabase Realtime to send each tile mark to the host.',
  },
  {
    title: 'Drake Warning',
    repo: 'drake-warning',
    description: 'I built a RuneLite plugin that tints the game screen to warn players when a drake’s volcanic breath is headed their way.',
    stack: ['Java', 'RuneLite', 'Gradle'],
    detail: 'I estimate the warning window from the drake’s attack rhythm, then use the projectile’s actual end cycle to clear the tint on impact.',
  },
  {
    title: 'Weather Dashboard',
    repo: 'WeatherDashboard',
    description: 'I put current conditions and a five-day forecast in one view so travelers can check each stop on a trip.',
    stack: ['JavaScript', 'jQuery', 'OpenWeather'],
    detail: 'I save distinct city searches in localStorage and turn them into buttons that fetch fresh weather on the next visit.',
  },
  {
    title: 'PlantSheets',
    repo: 'plantsheets2',
    description: 'I built a bonsai catalog so shoppers can compare photos, prices and ratings before taking a closer look at a tree.',
    stack: ['React', 'React Router', 'JavaScript'],
    detail: 'I use the product ID in each URL to pull the tree’s description and review count from the same data that powers the catalog.',
  },
  {
    title: 'Benford’s Law',
    repo: 'benfordsApp',
    description: 'I plotted the leading digits in 2009 census data to see how much more often a number starts with 1 than with 9.',
    stack: ['Python', 'pandas', 'Matplotlib', 'Flask'],
    detail: 'I paired a histogram of the census counts with a separate command-line demo that compares random samples against Benford’s predicted frequencies.',
  },
  {
    title: 'Employee Directory',
    repo: 'reactEmployeeDirectory',
    description: 'I made a directory for the times you know someone’s job but can’t remember their name.',
    stack: ['React', 'JavaScript', 'JSON'],
    detail: 'I filter employee cards by occupation as the user types and restore the full list from JSON when the search is cleared.',
  },
  {
    title: 'Budget Tracker',
    repo: 'budgetTracker',
    description: 'I built a ledger that shows how each deposit or expense changes the balance over time.',
    stack: ['JavaScript', 'Chart.js'],
    detail: 'I reverse a copy of the transaction list to plot a running balance in chronological order while keeping the newest entries at the top of the table.',
  },
  {
    title: 'Workout Tracker',
    repo: 'workoutTracker',
    description: 'I built a workout log that tracks miles on a run and sets in the weight room in a single session.',
    stack: ['Node.js', 'Express', 'MongoDB', 'Mongoose'],
    detail: 'I embed exercises in a workout document and use MongoDB’s $push operator to add each new exercise without replacing earlier ones.',
  },
  {
    title: 'Note Taker',
    repo: 'NoteTaker',
    description: 'I built a browser notepad for jotting down ideas, revisiting them later and clearing out the ones I no longer need.',
    stack: ['Node.js', 'Express', 'JSON'],
    detail: 'I assign each note a UUID before saving it to a JSON file so deleting one note leaves others with the same title intact.',
  },
  {
    title: 'Code Quiz',
    repo: 'CodeQuiz',
    description: 'I turned ten web development questions into a two-minute quiz that highlights which topics need another look.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    detail: 'I generate the radio buttons and score each response from the same question bank, taking five seconds off the clock for every wrong or blank answer.',
  },
  {
    title: 'README Generator',
    repo: 'ReadMeGenerator',
    description: 'I turned the repetitive parts of writing a README into a short command-line interview that produces a Markdown file.',
    stack: ['Node.js', 'Inquirer', 'Axios', 'GitHub API'],
    detail: 'I use Axios to look up the author’s GitHub username and append their avatar and profile link to the generated README.',
  },
]
