import { pickRoles, rolesRpc } from "./roles";

export default {
  id: "loom",
  setup(context: any) {
    const roles = context.client.rpc(rolesRpc);
    context.keymap.layer(() => ({
      mode: "global",
      commands: [
        {
          id: "loom.roles",
          title: "Loom roles",
          description: "Pick which Loom roles are on",
          slash: { name: "roles" },
          run: async () => {
            const picked = await pickRoles(await roles.get(null), (options) => context.ui.dialog.select({ title: "Loom roles", options }));
            if (picked) await roles.set(picked);
          },
        },
      ],
    }));
  },
};
