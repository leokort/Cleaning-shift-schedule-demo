import { DAYS } from "../data/Data";

const DAY_NAMES = {
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
};

export default function Manager({ shifts, setShifts, employees }) {
  const regularEmployees = employees.filter((e) => e.role === "Employee");
  const substitutes = employees.filter((e) => e.role === "Substitute");
  const absentShifts = shifts.filter((s) => s.status === "absent");

  const getEmployeeName = (employeeId) => {
    for (let i = 0; i < employees.length; i++) {
      if (employees[i].id === employeeId) {
        return employees[i].name;
      }
    }
    return "Unassigned";
  };

  // Find substitutes who are free on the target shift day
  const getSubstitutesForShift = (targetShift) => {
    const freeSubs = [];

    for (let i = 0; i < substitutes.length; i++) {
      const sub = substitutes[i];

      if (sub.id === targetShift.absentByEmployeeId) {
        continue;
      }

      let isBusy = false;
      for (let j = 0; j < shifts.length; j++) {
        if (
          shifts[j].day === targetShift.day &&
          shifts[j].employeeId === sub.id
        ) {
          isBusy = true;
        }
      }

      if (!isBusy) {
        freeSubs.push(sub);
      }
    }

    return freeSubs;
  };

  // Assign selected substitute and mark shift as scheduled
  const handleAssignSubstitute = (shiftId, substituteId) => {
    const updatedShifts = [];

    for (let i = 0; i < shifts.length; i++) {
      const shift = shifts[i];

      if (shift.id === shiftId) {
        updatedShifts.push({
          ...shift,
          employeeId: substituteId,
          status: "scheduled",
          absentByEmployeeId: null,
          absenceReason: "",
        });
      } else {
        updatedShifts.push(shift);
      }
    }

    setShifts(updatedShifts);
  };

  // Render a single table cell (regular, absent, or covered by substitute)
  const renderCell = (employee, day) => {
    let shift = null;

    for (let i = 0; i < shifts.length; i++) {
      const s = shifts[i];
      if (
        s.day === day &&
        (s.originalEmployeeId === employee.id || s.employeeId === employee.id)
      ) {
        shift = s;
        break;
      }
    }

    if (!shift) return <td key={day}>Off</td>;

    if (shift.status === "absent") {
      return (
        <td key={day} className="red">
          <span>Absent</span>
          <br />
          <span>{shift.absenceReason || "Sick Leave"}</span>
        </td>
      );
    }

    if (shift.employeeId !== employee.id) {
      return (
        <td key={day} className="green">
          <span>{getEmployeeName(shift.employeeId)}</span>
          <br />
          <span>{shift.time}</span>
        </td>
      );
    }

    return (
      <td key={day}>
        <span>{shift.time}</span>
      </td>
    );
  };

  return (
    <div>
      <div>
        <h2>Weekly Overview</h2>
        <p>Weekly shift matrix (Mon–Fri, 17:00 - 23:00) and substitutes.</p>
      </div>
      <div className="grid">
        <div className="box gap">
          <h2>{shifts.length}</h2>
          <p>Total Shifts</p>
        </div>
        <div className="box gap">
          <h2>{shifts.length - absentShifts.length}</h2>
          <p>Active Shifts</p>
        </div>
        <div className="box gap">
          <h2>{absentShifts.length}</h2>
          <p>Needs Substitute</p>
        </div>
      </div>

      {absentShifts.length > 0 && (
        <div className="box red">
          <h3>Needs Substitute ({absentShifts.length})</h3>
          {absentShifts.map((shift) => {
            const daySubs = getSubstitutesForShift(shift);
            return (
              <div key={shift.id} className="box row">
                <div>
                  <strong>
                    {DAY_NAMES[shift.day]} ({shift.time})
                  </strong>{" "}
                  — <span>{getEmployeeName(shift.originalEmployeeId)}</span>{" "}
                  <span>
                    {shift.absentByEmployeeId &&
                    shift.absentByEmployeeId !== shift.originalEmployeeId
                      ? `• ${getEmployeeName(shift.absentByEmployeeId)} cancelled`
                      : "• Needs substitute"}
                  </span>
                </div>
                <div className="gap">
                  {daySubs.length > 0 ? (
                    daySubs.map((sub) => (
                      <button
                        key={sub.id}
                        className="btn-green"
                        onClick={() => handleAssignSubstitute(shift.id, sub.id)}
                      >
                        + {sub.name}
                      </button>
                    ))
                  ) : (
                    <span>No substitutes free on {shift.day}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
      <div className="box">
        <table className="table">
          <thead>
            <tr>
              <th>Employee</th>
              {DAYS.map((day) => (
                <th key={day}>{DAY_NAMES[day]}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {regularEmployees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                {DAYS.map((day) => renderCell(emp, day))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
