import { useState } from "react";

export default function ShiftCard({
  shift,
  user,
  onEmployeeAbsence,
  onCancelAbsence,
  onClaimShift,
}) {
  const [reason, setReason] = useState("Sick Leave");

  const isOwnShift = shift.employeeId === user.employeeId;
  const isReportedByMe =
    shift.status === "absent" && shift.absentByEmployeeId === user.employeeId;
  const isOpenForSub =
    user.role === "substitute" && shift.status === "absent" && !isReportedByMe;
  const isCovered =
    shift.status === "scheduled" &&
    shift.originalEmployeeId === user.employeeId &&
    shift.employeeId !== user.employeeId;

  // Open shift available for substitutes to claim
  if (isOpenForSub) {
    return (
      <div className="box row green">
        <div>
          <h3>
            {shift.day} • {shift.time}
          </h3>
          <span className="badge green">OPEN SHIFT</span>
        </div>
        <button className="btn-green" onClick={() => onClaimShift(shift.id)}>
          Claim Open Shift
        </button>
      </div>
    );
  }

  // Shift marked as absent
  if (shift.status === "absent") {
    return (
      <div className="box row red">
        <div>
          <h3>
            {shift.day} • {shift.time}
          </h3>
          <p>{shift.absenceReason}</p>
          <span className="badge red">ABSENT</span>
        </div>
        {isReportedByMe && (
          <button onClick={() => onCancelAbsence(shift.id)}>
            Cancel Absence
          </button>
        )}
      </div>
    );
  }

  // Original employee's shift covered by a substitute
  if (isCovered) {
    return (
      <div className="box row gray">
        <div>
          <h3>
            {shift.day} • {shift.time}
          </h3>
          <p>Substitute arranged</p>
          <span className="badge">COVERED</span>
        </div>
      </div>
    );
  }

  // Regular scheduled shift
  return (
    <div className="box row">
      <div>
        <h3>
          {shift.day} • {shift.time}
        </h3>
        <span className="badge">SCHEDULED</span>
      </div>

      {isOwnShift && (
        <div className="gap">
          <select value={reason} onChange={(e) => setReason(e.target.value)}>
            <option value="Sick Leave">Sick Leave</option>
            <option value="Personal Emergency">Personal Emergency</option>
          </select>
          <button
            className="btn-red"
            onClick={() =>
              onEmployeeAbsence(shift.id, shift.employeeId, reason)
            }
          >
            Report Absence
          </button>
        </div>
      )}
    </div>
  );
}
