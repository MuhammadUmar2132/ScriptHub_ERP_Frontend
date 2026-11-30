import ModuleTableView from "@/components/shared/ModuleTableView";

const COLUMNS = ["Employee", "Date", "Check In", "Check Out", "Status"];

const ROWS = [
  [
    "Ayesha Khan",
    "30 Nov 2026",
    "09:05 AM",
    "06:12 PM",
    "Present"
  ],
  [
    "Hamza Ali",
    "30 Nov 2026",
    "09:30 AM",
    "—",
    "Working"
  ],
  [
    "Fatima Noor",
    "30 Nov 2026",
    "—",
    "—",
    "On Leave"
  ],
  [
    "Zain Malik",
    "30 Nov 2026",
    "08:55 AM",
    "05:45 PM",
    "Present"
  ]
];

export default function AttendanceView() {
  return (
    <ModuleTableView
      title="Attendance & Leave"
      icon="📅"
      description="Track daily attendance, check-in/check-out, and leave requests."
      columns={COLUMNS}
      rows={ROWS}
    />
  );
}
