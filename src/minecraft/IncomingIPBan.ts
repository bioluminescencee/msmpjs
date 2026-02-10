import {Player} from "./Player.js";

export interface IncomingIPBan {
    reason: string;
    expires: string;
    ip: string;
    source: string;
    player: Player;
}