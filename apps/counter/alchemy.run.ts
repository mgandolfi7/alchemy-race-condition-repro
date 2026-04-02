import alchemy from "alchemy";
import { DurableObjectNamespace, Worker } from "alchemy/cloudflare";
import path from "node:path";

const app = await alchemy("counter");



const counter = DurableObjectNamespace("counter", {
  className: "SharedCounter",
  sqlite: true,
});

export const host = await Worker("Host", {
  entrypoint: path.join(import.meta.dirname, "src", "do-provider.ts"),
  bindings: {
    SHARED_COUNTER: counter
  },
});


export const client = await Worker("Client", {
  entrypoint: path.join(import.meta.dirname, "src", "index.ts"),
  bindings: {
    SHARED_COUNTER: host.bindings.SHARED_COUNTER
  },
});


if (import.meta.main) {
  console.log({ url: host.url });
}

await app.finalize();
