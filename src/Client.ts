import EventEmitter from "events";
import WebSocket from "ws";
import { Events } from "./Events.js";
import { Allowlist } from "./methods/Allowlist.js";
import { MinecraftAPIError } from "./Errors.js";
import { ServerSettings } from "./methods/ServerSettings.js";
import { Bans } from "./methods/Bans.js";
import { Players } from "./methods/Players.js";
import { IPBans } from "./methods/IPBans.js";
import { Operators } from "./methods/Operators.js";
import { ServerMethods } from "./methods/ServerMethods.js";
import { GameRules } from "./methods/GameRules.js";
import { ServerState } from "./minecraft/ServerState.js";
import { Player } from "./minecraft/Player.js";
import { Operator } from "./minecraft/Operator.js";
import { IPBan } from "./minecraft/IPBan.js";
import { UserBan } from "./minecraft/UserBan.js";
import { TypedGameRule } from "./minecraft/TypedGameRule.js";

declare interface Client {
    /**
     * See {@link Events}
     */
    on<T extends keyof Events>(event: T, listener: Events[T]): this;
    emit<T extends keyof Events>(event: T, ...args: Parameters<Events[T]>): boolean;
}

/**
 * Represents a connection to a Minecraft server using the JSON-RPC over WebSocket protocol. The starting point for interacting with the Minecraft Server Management Protocol API.
 */
class Client extends EventEmitter {
    private ws: WebSocket;
    private resolveCallbacks: Map<number, ((res: JSONResponse) => void) | null>;
    private retryInterval: number;
    readonly address: (string | URL);
    readonly secret: string;

    readonly allowlist: Allowlist;
    readonly bans: Bans;
    readonly gameRules: GameRules;
    readonly ipBans: IPBans;
    readonly operators: Operators;
    readonly players: Players;
    readonly serverMethods: ServerMethods;
    readonly serverSettings: ServerSettings;

    constructor(address: (string | URL), secret: string) {
        super();
        this.allowlist = new Allowlist(this);
        this.bans = new Bans(this);
        this.gameRules = new GameRules(this);
        this.ipBans = new IPBans(this);
        this.operators = new Operators(this);
        this.players = new Players(this);
        this.serverMethods = new ServerMethods(this);
        this.serverSettings = new ServerSettings(this);

        this.resolveCallbacks = new Map();
        this.retryInterval = 0;
        this.address = address;
        this.secret = secret;
        this.ws = new WebSocket(this.address, [], {
            headers: {
                "Authorization": "Bearer " + this.secret
            }
        });
        this.#connnect(false);
    }
    #connnect(create?: boolean) {
        if (create === undefined || create === true) {
            this.ws = new WebSocket(this.address, [], {
                headers: {
                    "Authorization": "Bearer " + this.secret
                }
            });
        }
        this.ws.on("open", () => {
            this.emit("ready");
        });
        this.ws.on("message", message => {
            this.#onMessage(message);
        });
        this.ws.on("close", () => {
            this.emit("disconnected");
        });
    }
    /**
     * Reconnects to the server.
     */
    reconnect() {
        this.#connnect();
    }
    /**
     * Send a jsonrpc message to the server.
     * @param method The method name to call.
     * @param callback The callback function to handle the response.
     * @param params The parameters to send with the method call.
     */
    sendMessage(method: string, callback?: (res: JSONResponse) => void, params?: Array<unknown>) {
        let id = this.resolveCallbacks.size;
        this.resolveCallbacks.set(id, (callback ? callback : null));
        this.ws.send(JSON.stringify({
            jsonrpc: "2.0",
            method: method,
            id,
            params
        }));
    }
    /**
     * Calls an API method and returns a promise that resolves with the result.
     * @param method The method name to call.
     * @param params The parameters to send with the method call.
     * @returns A promise that resolves with the result of the method call.
     * @throws MinecraftAPIError if the server returns an error response.
     */
    callMethod(method: string, params?: Array<unknown>) {
        return new Promise((res: (r: unknown) => void, rej) => {
            this.sendMessage(method, response => {
                if (response.error) {
                    throw new MinecraftAPIError(response.error.message);
                }
                else if (response.result !== undefined) {
                    res(response.result);
                }
            }, params);
        });
    }
    #onMessage(data: WebSocket.RawData) {
        this.emit("wsmessage", data);
        const response = JSON.parse(data.toString());
        if (response.id !== undefined) {
            const func = this.resolveCallbacks.get(response.id);
            if (func) func.call(this, response);
            this.resolveCallbacks.delete(response.id);
        }
        else if (response.method && response.method.startsWith("minecraft:notification")) {
            const request = response as JSONRequest;
            const param = request.params ? request.params[0] : null;
            const method = request.method.substring(23);
            switch (method) {
                case "server/started":
                    this.emit("serverstart");
                    break;
                case "server/stopping":
                    this.emit("serverstopping");
                    break;
                case "server/saving":
                    this.emit("serversaving");
                    break;
                case "server/saved":
                    this.emit("serversaved");
                    break;
                case "server/status":
                    if (param) this.emit("status", (<ServerState>param))
                    else throw new MinecraftAPIError("Notification missing parameters");
                    break;
                case "server/activity":
                    this.emit("activity");
                    break;
                case "players/joined":
                    if (param) this.emit("playerjoined", <Player>param)
                    else throw new MinecraftAPIError("Notification missing parameters");
                    break;
                case "players/left":
                    if (param) this.emit("playerleft", <Player>param)
                    else throw new MinecraftAPIError("Notification missing parameters");
                    break;
                case "operators/added":
                    if (param) this.emit("operatoradded", <Operator>param)
                    else throw new MinecraftAPIError("Notification missing parameters");
                    break;
                case "operators/removed":
                    if (param) this.emit("operatorremoved", <Operator>param)
                    else throw new MinecraftAPIError("Notification missing parameters");
                    break;
                case "allowlist/added":
                    if (param) this.emit("allowlistadd", <Player>param)
                    else throw new MinecraftAPIError("Notification missing parameters");
                    break;
                case "allowlist/removed":
                    if (param) this.emit("allowlistremove", <Player>param)
                    else throw new MinecraftAPIError("Notification missing parameters");
                    break;
                case "ip_bans/added":
                    if (param) this.emit("ipbanadd", <IPBan>param)
                    else throw new MinecraftAPIError("Notification missing parameters");
                    break;
                case "ip_bans/removed":
                    if (param) this.emit("ipbanremove", <string>param)
                    else throw new MinecraftAPIError("Notification missing parameters");
                    break;
                case "bans/added":
                    if (param) this.emit("banlistadded", <UserBan>param)
                    else throw new MinecraftAPIError("Notification missing parameters");
                    break;
                case "bans/removed":
                    if (param) this.emit("banlistremoved", <Player>param)
                    else throw new MinecraftAPIError("Notification missing parameters");
                    break;
                case "gamerules/updated":
                    if (param) this.emit("gameruleupdated", <TypedGameRule>param)
                    else throw new MinecraftAPIError("Notification missing parameters");
                    break;                
            }
        }

    }
}

export interface JSONRequest {
    jsonrpc: string;
    method: string;
    id?: number;
    params?: Array<unknown>;
}
/**
 * JSON-RPC response object
 */
export interface JSONResponse {
    jsonrpc: string;
    id: number;
    result?: Object;
    error?: JSONError;
}
/**
 * JSON-RPC error object
 */
export interface JSONError {
    code: JSONErrorCode;
    message: string;
    data?: Object;
}
export enum JSONErrorCode {
    ParseError = -32700,
    InvalidRequest = -32600,
    MethodNotFound = -32601,
    InvalidParams = -32602,
    InternalError = -32603
}

export { Client };