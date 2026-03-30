type Role = 'employee' | 'manager' | 'director' | 'hr'

export const mapRole = ({
  jobTitle,
  department,
}: {
  jobTitle: string
  department: string
}): Role => {
  const title = jobTitle.toLowerCase()
  const dept = department.toLowerCase()

  // 🟣 1. HR OVERRIDE (STRONG SIGNAL)
  if (dept.includes('human resource') || dept.includes('hr')) {
    return 'hr'
  }

  // 🟣 2. DIRECTOR LEVEL
  if (title.includes('director')) {
    return 'director'
  }

  // 🟣 3. MANAGER LEVEL
  if (
    title.includes('head') ||
    title.includes('supervisor') ||
    title.includes('assistant director')
  ) {
    return 'manager'
  }

  // 🟣 4. DEFAULT
  return 'employee'
}
