import { client } from "../alchemy.run";
import type { SharedCounter } from "./do-provider";


export default {
  fetch: async (req, env) => {
    const id = env.SHARED_COUNTER.idFromName("global");
    const counter = env.SHARED_COUNTER.get(id);

    if (req.method === "POST") {
      // @ts-expect-error rpc wip
      return Response.json({ count: await counter.increment() });
    }

    if (req.method === "DELETE") {
      return Response.json({ count: await counter.decrement() });
    }

    return Response.json({ count: await counter.getCount() });
  },
} satisfies ExportedHandler<typeof client.Env>;
