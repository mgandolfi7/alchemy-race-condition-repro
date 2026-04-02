# REPRODUCTION

The race condition occurs when a durable object is bound to another worker. In its current state, the monorepo will cause an error because the DO is bound to the backend worker.


To reproduce the error, run `turbo dev` repeatedly (usually <5x) until a race condition causes frontend to repeately emit `WARN`s :
```zsh
WARN Resource 'backend/my-username/worker' is not in a stable state after 1257ms, be sure to check if
 your input props are deterministic: {
  entrypoint: '/Users/my-username/dev/alchemy-race-condition-repro/apps/backend/src/index.ts',
  bindings: {
    db: {
      type: 'd1',
      id: '',
      name: 'backend-db-my-username',
      migrationsTable: 'd1_migrations',
      dev: [Object],
      jurisdiction: 'default',
      Symbol(alchemy::ResourceKind): 'cloudflare::D1Database',
      Symbol(alchemy::ResourceID): 'db',
      Symbol(alchemy::ResourceFQN): 'backend/my-username/db',
    ...Finishing writing to cache...                                                                                            Symbol(alchemy::ResourceScope): Scope(backend/my-username),
      Symbol(alchemy::ResourceSeq): 0
    },
    COUNTER: {
      entrypoint: '/Users/my-username/dev/alchemy-race-condition-repro/apps/counter/src/index.ts',
      bindings: [Object],
      type: 'service',
      id: 'Client',
      name: 'counter-client-my-username',
      cwd: '',
      compatibilityDate: '2026-03-10',
      compatibilityFlags: [],
      format: 'esm',
      createdAt: 1775160538966,
      updatedAt: 1775161550397,
      url: 'http://localhost:1341/',
      routes: [],
      domains: [],
      dev: [Object],
      Symbol(alchemy::ResourceKind): 'cloudflare::Worker',
      Symbol(alchemy::ResourceID): 'Client',
      Symbol(alchemy::ResourceFQN): 'counter/my-username/Client',
      Symbol(alchemy::ResourceScope): Scope(backend/my-username),
      Symbol(alchemy::ResourceSeq): 1
    },
    API_KEY: Secret(alchemy:anonymous-secret-14),
    key: 'value'
  }
}
```

To stop the error, simply go to `apps/backend/alchemy.run.ts` and comment out:
```ts
import { client } from "counter/alchemy";
```
and
```ts
    COUNTER: client,
```

I am not sure if this is related but the Cloudflare team is currently refactoring the Dev Registry. https://github.com/cloudflare/workers-sdk/pull/12600. Before migrating to alchemy, we ran into several issues with bindng to DOs during local dev such as https://github.com/cloudflare/workers-sdk/issues/11944.
