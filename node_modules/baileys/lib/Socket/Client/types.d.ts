import { captureRejectionSymbol, EventEmitter } from 'events';
import { URL } from 'url';
import type { SocketConfig } from '../../Types/index.js';
export declare abstract class AbstractSocketClient extends EventEmitter {
    url: URL;
    config: SocketConfig;
    abstract get isOpen(): boolean;
    abstract get isClosed(): boolean;
    abstract get isClosing(): boolean;
    abstract get isConnecting(): boolean;
    /**
     * Called when an async listener on this client rejects. Stanza listeners are async,
     * and without this a rejection is unhandled, which ends the process on default Node.
     */
    onListenerError?: (err: unknown, event: string | symbol) => void;
    constructor(url: URL, config: SocketConfig);
    [captureRejectionSymbol](err: unknown, event: string | symbol): void;
    abstract connect(): void;
    abstract close(): void;
    abstract send(str: Uint8Array | string, cb?: (err?: Error) => void): boolean;
}
//# sourceMappingURL=types.d.ts.map