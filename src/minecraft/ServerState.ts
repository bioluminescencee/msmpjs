import {Player} from "./Player.js";
import {Version} from "./Version.js";

export interface ServerState {
    players: Player[];
    started: boolean;
    version: Version;
}