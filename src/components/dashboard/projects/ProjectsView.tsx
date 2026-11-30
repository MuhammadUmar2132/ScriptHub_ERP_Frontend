import ModuleTableView from "@/components/shared/ModuleTableView";

const COLUMNS = ["Project", "Lead", "Status", "Progress", "Deadline"];

const ROWS = [
  [
    "ERP Migration v2",
    "M. Umar",
    "In Progress",
    "65%",
    "31 Jan 2027"
  ],
  [
    "Client Portal",
    "Akif Raza",
    "Planning",
    "15%",
    "15 Mar 2027"
  ],
  [
    "Mobile App",
    "Hamza Ali",
    "In Progress",
    "40%",
    "28 Feb 2027"
  ],
  [
    "Data Analytics",
    "Fatima Noor",
    "On Hold",
    "20%",
    "TBD"
  ]
];

export default function ProjectsView() {
  return (
    <ModuleTableView
      title="Project Management"
      icon="🗂️"
      description="Track projects, milestones, and team assignments."
      columns={COLUMNS}
      rows={ROWS}
    />
  );
}
