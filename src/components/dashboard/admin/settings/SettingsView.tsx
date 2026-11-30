import ModuleTableView from "@/components/shared/ModuleTableView";

const COLUMNS = ["Setting", "Category", "Value", "Last Updated"];

const ROWS = [
  [
    "Company Name",
    "General",
    "ScriptHub Technologies",
    "15 Nov 2026"
  ],
  [
    "Fiscal Year Start",
    "Finance",
    "July 1",
    "01 Jul 2026"
  ],
  [
    "Password Policy",
    "Security",
    "Min 8 chars, special required",
    "10 Oct 2026"
  ],
  [
    "Email Gateway",
    "Integration",
    "SMTP (smtp.scripthub.com)",
    "20 Nov 2026"
  ]
];

export default function SettingsView() {
  return (
    <ModuleTableView
      title="System Settings"
      icon="⚙️"
      description="Configure company info, modules, security, and integrations."
      columns={COLUMNS}
      rows={ROWS}
    />
  );
}
