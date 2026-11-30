import ModuleTableView from "@/components/shared/ModuleTableView";

const COLUMNS = ["Employee ID", "Name", "Department", "Designation", "Status"];

const ROWS = [
  [
    "EMP-1024",
    "Ayesha Khan",
    "Engineering",
    "Sr. Frontend Engineer",
    "Active"
  ],
  [
    "EMP-1025",
    "Hamza Ali",
    "Engineering",
    "Backend Developer",
    "Active"
  ],
  [
    "EMP-1026",
    "Fatima Noor",
    "Design",
    "UI/UX Designer",
    "Active"
  ],
  [
    "EMP-1027",
    "Zain Malik",
    "Operations",
    "Supply Chain Analyst",
    "On Leave"
  ]
];

export default function EmployeesView() {
  return (
    <ModuleTableView
      title="Employee Directory"
      icon="👥"
      description="Manage employee profiles, departments, and designations."
      columns={COLUMNS}
      rows={ROWS}
    />
  );
}
