import { ClaireX } from "@clairex/core";
import { puppetKey } from "./keys/puppet.key.cx";

new ClaireX(3000).unlock(new puppetKey()).listen();
