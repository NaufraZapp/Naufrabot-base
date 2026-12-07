import { captureRejectionSymbol, EventEmitter } from 'events';
import { URL } from 'url';
export class AbstractSocketClient extends EventEmitter {
    constructor(url, config) {
        super({ captureRejections: true });
        this.url = url;
        this.config = config;
        this.setMaxListeners(0);
    }
    [captureRejectionSymbol](err, event) {
        if (this.onListenerError) {
            this.onListenerError(err, event);
        }
        else {
            this.emit('error', err);
        }
    }
}
//# sourceMappingURL=types.js.map