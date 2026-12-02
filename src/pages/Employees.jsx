export default function Employees({ employees }) {
  const FTemployees = employees.filter((emp) => emp.role === "Employee");
  const substitutes = employees.filter((emp) => emp.role === "Substitute");

  return (
    <div>
      <div>
        <h2>Employees & Substitutes</h2>
        <p>Overview of permanent employees and substitute pool.</p>
      </div>

      <h3>Employees</h3>
      <div className="grid">
        {FTemployees.map((emp) => (
          <div key={emp.id} className="box gap">
            <h3>{emp.name}</h3>
          </div>
        ))}
      </div>

      <h3>Substitutes</h3>
      <div className="grid">
        {substitutes.map((emp) => (
          <div key={emp.id} className="box gap">
            <h3>{emp.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
