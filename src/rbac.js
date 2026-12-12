const roleDefinitions = {
  owner: {
    label: "Owner",
    capabilities: [
      "dashboard",
      "members",
      "checkin",
      "pos",
      "schedule",
      "reports",
      "settings",
      "revenue",
      "users",
      "branches",
    ],
  },
  staff: {
    label: "Resepsionis",
    capabilities: [
      "dashboard",
      "members",
      "checkin",
      "pos",
      "schedule",
      "settings",
    ],
  },
};

export const demoUsers = [
  {
    id: "andi",
    name: "Andi Rahman",
    role: "owner",
    branchId: null,
  },
  {
    id: "dewi",
    name: "Dewi Anggraini",
    role: "staff",
    branchId: "veteran",
  },
];

export const roleLabel = (user) => roleDefinitions[user?.role]?.label ?? "Staf";

export const can = (user, capability) =>
  Boolean(
    user && roleDefinitions[user.role]?.capabilities.includes(capability),
  );
