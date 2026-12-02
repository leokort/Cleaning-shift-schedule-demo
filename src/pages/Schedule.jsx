import ShiftCard from "../components/ShiftCard";

export default function Schedule({ user, shifts, setShifts }) {
  // Mark shift as absent and open for substitutes
  const handleEmployeeAbsence = (shiftId, employeeId, reason) => {
    const updated = [];

    for (let i = 0; i < shifts.length; i++) {
      const shift = shifts[i];
      if (shift.id === shiftId) {
        updated.push({
          ...shift,
          status: "absent",
          employeeId: null,
          absentByEmployeeId: employeeId,
          absenceReason: reason,
        });
      } else {
        updated.push(shift);
      }
    }

    setShifts(updated);
  };

  // Cancel reported absence and restore shift to original employee
  const handleCancelAbsence = (shiftId) => {
    const updated = [];

    for (let i = 0; i < shifts.length; i++) {
      const shift = shifts[i];
      if (shift.id === shiftId) {
        updated.push({
          ...shift,
          status: "scheduled",
          employeeId: user.employeeId,
          absentByEmployeeId: null,
          absenceReason: "",
        });
      } else {
        updated.push(shift);
      }
    }

    setShifts(updated);
  };

  // Assign open shift to the substitute who claimed it
  const handleClaimShift = (shiftId) => {
    const updated = [];

    for (let i = 0; i < shifts.length; i++) {
      const shift = shifts[i];
      if (shift.id === shiftId) {
        updated.push({
          ...shift,
          employeeId: user.employeeId,
          status: "scheduled",
          absentByEmployeeId: null,
          absenceReason: "",
        });
      } else {
        updated.push(shift);
      }
    }

    setShifts(updated);
  };

  // Filter shifts based on user role (own shifts vs. open shifts for substitutes)
  const visibleShifts = [];

  for (let i = 0; i < shifts.length; i++) {
    const shift = shifts[i];
    const isMyShift =
      shift.employeeId === user.employeeId ||
      shift.originalEmployeeId === user.employeeId ||
      shift.absentByEmployeeId === user.employeeId;

    if (user.role === "substitute") {
      if (shift.status === "absent" || isMyShift) {
        visibleShifts.push(shift);
      }
    } else if (isMyShift) {
      visibleShifts.push(shift);
    }
  }

  if (visibleShifts.length === 0) {
    return (
      <div>
        <p>No shifts available.</p>
      </div>
    );
  }

  return (
    <div>
      {visibleShifts.map((shift) => (
        <ShiftCard
          key={shift.id}
          shift={shift}
          user={user}
          onEmployeeAbsence={handleEmployeeAbsence}
          onCancelAbsence={handleCancelAbsence}
          onClaimShift={handleClaimShift}
        />
      ))}
    </div>
  );
}
