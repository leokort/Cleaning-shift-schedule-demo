export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri",];

export const INITIAL_EMPLOYEES = [
  { id: 1, name: "Matti", role: "Employee" },
  { id: 2, name: "Employee_2", role: "Employee" },
  { id: 3, name: "Employee_3", role: "Employee" },
  { id: 4, name: "Employee_4", role: "Employee" },
  { id: 5, name: "Maija", role: "Substitute" },
  { id: 6, name: "Substitute_2", role: "Substitute" },
];

export const INITIAL_SHIFTS = [];

for (let i = 0; i < DAYS.length; i++) {
  for (let j = 0; j < INITIAL_EMPLOYEES.length; j++) {
    const emp = INITIAL_EMPLOYEES[j];

    if (emp.role === "Employee") {
      INITIAL_SHIFTS.push({
        id: INITIAL_SHIFTS.length + 1,
        day: DAYS[i],
        time: "17:00 - 23:00",
        employeeId: emp.id,
        originalEmployeeId: emp.id,
        status: "scheduled",
        absenceReason: "",
      });
    }
  }
}

export const DEMO_USERS = [
  {
    username: "manager",
    password: "demo123",
    name: "Kari",
    role: "manager",
    employeeId: null,
  },
  {
    username: "employee",
    password: "demo123",
    name: "Matti",
    role: "employee",
    employeeId: 1,
  },
  {
    username: "substitute",
    password: "demo123",
    name: "Maija",
    role: "substitute",
    employeeId: 5,
  },
];
