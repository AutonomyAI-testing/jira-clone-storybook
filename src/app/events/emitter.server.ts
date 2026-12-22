import { EventEmitter } from "events";

/**
 * The shared emitter every issue write publishes on and the board's SSE route
 * subscribes to. It lives in a `.server` module on purpose: it is the only
 * place that needs Node's `events`, and client components such as the board
 * import the event names alone (`@app/events`).
 */
export const emitter = new EventEmitter();
