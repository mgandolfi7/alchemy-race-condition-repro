import { DurableObject } from "cloudflare:workers";
import { host } from "../alchemy.run";



export class SharedCounter extends DurableObject {
  async getCount() {
    return Number((await this.ctx.storage.get<number>("count")) ?? 0);
  }

  async increment() {
    const next = (await this.getCount()) + 1;
    await this.ctx.storage.put("count", next);
    return next;
  }

  async decrement() {
    const next = (await this.getCount()) - 1;
    await this.ctx.storage.put("count", next);
    return next;
  }
}

export default {
  fetch() {
    return new Response("Shared counter host", { status: 200 });
  },
} satisfies ExportedHandler<typeof host.Env>;
