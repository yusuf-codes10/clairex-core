import type { ClaireContext } from "../../src/core/context";
import { ClaireMiddleware } from "../../src/core/middleware";

export class global extends ClaireMiddleware {
    override before(c: ClaireContext): void {
        console.log('Global Middleware');
    }
}