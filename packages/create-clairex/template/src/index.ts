import { ClaireX } from "@clairex/core";
import { userKey } from "./keys/user.key.cx";

new ClaireX(3000).unlock(new userKey()).listen();
