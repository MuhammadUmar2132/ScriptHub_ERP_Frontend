import ModuleTableView from "@/components/shared/ModuleTableView";

const COLUMNS = ["Task", "Project", "Priority", "Due Date", "Status"];

const ROWS = [
  [
    "Design login UI",
    "ERP Migration v2",
    "High",
    "01 Dec 2026",
    "In Progress"
  ],
  [
    "Write API docs",
    "Client Portal",
    "Medium",
    "05 Dec 2026",
    "To Do"
  ],
  [
    "Fix sidebar bug",
    "ERP Migration v2",
    "High",
    "02 Dec 2026",
    "To Do"
  ],
  [
    "Review PR #142",
    "Mobile App",
    "Low",
    "03 Dec 2026",
    "Done"
  ]
];

export default function TasksView() {
  return (
    <ModuleTableView
      title="My Tasks"
      icon="✅"
      description="Your personal task board \u2014 view, update, and track your work."
      columns={COLUMNS}
      rows={ROWS}
    />
  );
}
