import { roles as allRoles, rolesRpc } from "./roles";

// Only what Loom calls. `@opencode-ai/plugin` 1.19.6 has no types for these calls.
type TuiContext = {
  client: { rpc(contract: typeof rolesRpc): { get(input: null): Promise<string[]>; set(picked: string[]): Promise<string[]> } };
  keymap: { layer(build: () => unknown): void };
  ui: {
    dialog: {
      select(dialog: { title: string; current?: string; options: { title: string; value: string; description: string }[] }): Promise<string | undefined>;
    };
  };
};

export default {
  id: "loom",
  setup(context: TuiContext) {
    const roles = context.client.rpc(rolesRpc);
    context.keymap.layer(() => ({
      mode: "global",
      commands: [
        {
          id: "loom.roles",
          title: "Loom roles",
          description: "Pick which Loom roles are on",
          slash: { name: "roles" },
          // OpenCode 2 has no multi-select dialog and cannot change an open one, so each pick reopens the list.
          run: async () => {
            const on = new Set<string>(await roles.get(null));
            for (let choice: string | undefined; ; ) {
              choice = await context.ui.dialog.select({
                title: "Loom roles",
                current: choice,
                options: [
                  ...allRoles.map((role) => ({ title: `${on.has(role.name) ? "✓" : " "} ${role.name}`, value: role.name, description: role.description })),
                  { title: "Done", value: "", description: "Save and reload skills. Nothing ticked means every skill." },
                ],
              });
              if (choice === undefined) return;
              if (!choice) return roles.set([...on]);
              if (!on.delete(choice)) on.add(choice);
            }
          },
        },
      ],
    }));
  },
};
