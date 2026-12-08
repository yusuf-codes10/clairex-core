import { ClaireX } from "../src";
import { puppetKey } from "./keys/puppet.key.cx";
// import { Purdy } from "./keys/users.cx";

new ClaireX(2300).unlock(new puppetKey()).listen();
