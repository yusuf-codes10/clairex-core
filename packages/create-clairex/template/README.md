# ClaireX App

Built with [ClaireX](https://github.com/yusuf-codes10/clairex-core) — a class-based, explicitly-typed web framework for Bun.

## Run

```bash
bun install
bun dev
```

Server starts on `http://localhost:3000`.

## Try it

```bash
# list puppets
curl http://localhost:3000/puppets

# one puppet
curl http://localhost:3000/puppets/1

# create — every field required
curl -X POST http://localhost:3000/puppets \
  -H "Content-Type: application/json" \
  -d '{"id":6,"name":"Pedro","color":"Blue","species":"Parrot","catchphrase":"Squawk first, ask later."}'

# validation failure — name too short
curl -X POST http://localhost:3000/puppets \
  -H "Content-Type: application/json" \
  -d '{"id":7,"name":"Pe","color":"Blue","species":"Parrot","catchphrase":"Squawk first, ask later."}'

# partial update — only the fields you send
curl -X PATCH http://localhost:3000/puppets/1 \
  -H "Content-Type: application/json" \
  -d '{"color":"Green"}'

# immutable field rejected on PATCH
curl -X PATCH http://localhost:3000/puppets/1 \
  -H "Content-Type: application/json" \
  -d '{"id":99}'
```

## Structure

```
src/
├── index.ts                              the app — unlock keys, start the server
├── types/puppet.ts                       compile-time shape
├── keys/puppet.key.cx                    routes + handlers for one resource
└── validators/puppet.validator.cx        runtime shape — one validator per resource
```

## `.cx` files

`.cx` files are TypeScript with extra rules enforced at load time: every file
must export a class, and every method must declare an explicit return type. A
violation stops the process before the server starts.

This requires the loader, registered in `bunfig.toml`:

```toml
preload = ["@clairex/core/plugin"]
```

**Do not remove that line** — without it, `.cx` files are parsed with no loader
and their exports will not be found.

### Editor support

For `.cx` files to behave like `.ts` in VS Code (IntelliSense, hover, go-to-definition),
install the ClaireX extension. It is optional — the framework runs fine without it.

## Validation

One validator per resource. ClaireX adjusts enforcement based on the HTTP method:

| Method | `required` enforced | Notes |
|--------|--------------------|-------|
| POST / PUT | ✅ yes | full body |
| PATCH | ❌ no | partial — type/min/max still checked |
| GET / DELETE | — | skipped, no body |

Read the validated body with the accessor that matches the method:

```typescript
const body  = c.valid<Puppet>();      // POST/PUT — every field guaranteed
const patch = c.patched<Puppet>();    // PATCH — returns Partial<Puppet>
```

Using the wrong one throws immediately with a message naming the fix.
