/**
 * Represents an API error returned by the Minecraft server
 */
export class MinecraftAPIError extends Error {
    constructor(message: string, code?: number) {
        super();
        this.name = "MinecraftAPIError";
        this.message = message;
    }
}