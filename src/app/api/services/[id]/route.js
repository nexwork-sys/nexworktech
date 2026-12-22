import { Service } from "@/lib/models";
import { crudItem } from "@/lib/crud";

export const { PUT, DELETE } = crudItem(
  Service,
<<<<<<< HEAD
  { kind: "enum:ai,aiot,industrial,web", tag: "string", title: "string", description: "string", features: "list", order: "number" },
=======
  { kind: "enum:ai,aiot,industrial", tag: "string", title: "string", description: "string", features: "list", order: "number" },
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
  ["title"]
);
