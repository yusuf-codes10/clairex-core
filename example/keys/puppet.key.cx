import { ClaireKey } from "../../src/core/key";
import { ClaireContext } from "../../src/core/context";
import { ClaireException } from "../../src/core/exception";
import { puppetValidator } from "../validators/puppet.validator.cx";
import type { Puppet } from "../types/puppet";

const puppets: Puppet[] = [
  { id: 1, name: "Daphne", color: "Pink", species: "Flamingo", catchphrase: "I was born ready, just late." },
  { id: 2, name: "Diego", color: "Orange", species: "Fox", catchphrase: "Trust me, I'm a fox." },
  { id: 3, name: "Debra", color: "Teal", species: "Owl", catchphrase: "Per my last hoot..." },
  { id: 4, name: "Dwayne", color: "Brown", species: "Sloth", catchphrase: "I'll get to it." },
  { id: 5, name: "Dolores", color: "Purple", species: "Dragon", catchphrase: "I'm not angry, I'm just warm." },
];

/**
 * A ClaireKey is one self-contained resource: prefix, routes, handlers,
 * and scoped middleware. Unlock it on the app to mount every route at once.
 */
export class puppetKey extends ClaireKey {
  constructor() {
    super("/puppets");
  }

  protected register(): void {
    this.routes("get", "/", this.getPuppets);
    this.routes("get", "/:id", this.getPuppetById);
    this.routes("post", "/", this.createPuppet, [new puppetValidator()]);
    this.routes("patch", "/:id", this.updatePuppet, [new puppetValidator()]);
  }

  private getPuppets(c: ClaireContext): Response {
    return c.response.json(puppets);
  }

  private getPuppetById(c: ClaireContext): Response {
    const { id } = c.request.params;
    const found: Puppet | undefined = puppets.find((p) => p.id === Number(id));

    if (!found) throw new ClaireException(404, "Puppet not found!");

    return c.response.json(found);
  }

  /**
   * POST — the body is fully validated, so `valid<Puppet>()` guarantees every field.
   */
  private createPuppet(c: ClaireContext): Response {
    const body: Puppet = c.valid<Puppet>();

    if (puppets.find((p) => p.id === body.id)) {
      return new ClaireException(400, "Puppet id already exists!").toResponse();
    }

    puppets.push(body);
    return c.response.json(puppets, 201);
  }

  /**
   * PATCH — only the fields the client sent were validated, so `patched<Puppet>()`
   * returns `Partial<Puppet>`. TypeScript then forces a presence check before each
   * assignment, which prevents overwriting stored values with `undefined`.
   */
  private updatePuppet(c: ClaireContext): Response {
    const { id } = c.request.params;
    const patch: Partial<Puppet> = c.patched<Puppet>();

    const found: Puppet | undefined = puppets.find((p) => p.id === Number(id));

    if (!found) return new ClaireException(404, "Puppet not found!").toResponse();

    if (patch.name !== undefined) found.name = patch.name;
    if (patch.color !== undefined) found.color = patch.color;
    if (patch.species !== undefined) found.species = patch.species;
    if (patch.catchphrase !== undefined) found.catchphrase = patch.catchphrase;

    return c.response.json(found);
  }
}
