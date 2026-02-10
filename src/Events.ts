import WebSocket from "ws";
import { ServerState } from "./minecraft/ServerState.js";
import { Player } from "./minecraft/Player.js";
import { Operator } from "./minecraft/Operator.js";
import { UserBan } from "./minecraft/UserBan.js";
import { IPBan } from "./minecraft/IPBan.js";
import { TypedGameRule } from "./minecraft/TypedGameRule.js";

export interface Events {
    /**
     * Emitted when the client is ready.
     */
    "ready": () => void;
    /**
     * Emitted when the client is disconnected.
     */
    "disconnected": () => void;
    /**
     * Emitted when a WebSocket message is received from the server.
     * @param data The raw data received from the WS server.
     */
    "wsmessage": (data: WebSocket.RawData) => void;
    /**
     * Server started
     */
    "serverstart": () => void;
    /**
     * Server shutting down 
     */
    "serverstopping": () => void;
    /**
     * Server save started 
     */
    "serversaving": () => void;
    /**
     * Server save completed 
     */
    "serversaved": () => void;
    /**
     * Server status heartbeat 
     * @param status The current server state
     */
    "status": (status: ServerState) => void;
    /**
     * Network connection initialized
     */
    "activity": () => void;
    /**
     * Player joined
     * @param player The player that joined
     */
    "playerjoined": (player: Player) => void;
    /**
     * Player left
     * @param player The player that left
     */
    "playerleft": (player: Player) => void;
    /**
     * Player was oped
     * @param player The operator that was added
     */
    "operatoradded": (player: Operator) => void;
    /**
     * Player was deoped 
     * @param player The operator that was removed
     */
    "operatorremoved": (player: Operator) => void;
    /**
     * Player was added to the allowlist
     * @param player The player that was added
     */
    "allowlistadd": (player: Player) => void;
    /**
     * Player was removed from the allowlist
     * @param player The player that was removed
     */
    "allowlistremove": (player: Player) => void;
    /**
     * Player was added to the ban list
     * @param player The ban that was added
     */
    "banlistadded": (player: UserBan) => void;
    /**
     * Player was removed from the ban list
     * @param player The player that was removed
     */
    "banlistremoved": (player: Player) => void;
    /**
     * Ip was added to ip ban list
     * @param player The IP ban that was added
     */
    "ipbanadd": (player: IPBan) => void;
    /**
     * Ip was removed from ip ban list
     * @param player The IP that was unbanned
     */
    "ipbanremove": (player: string) => void;
    /**
     * Gamerule was changed
     * @param gamerule The gamerule that was updated
     */
    "gameruleupdated": (gamerule: TypedGameRule) => void;
}