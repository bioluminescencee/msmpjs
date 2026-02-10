# msmpjs
A basic Node.js TypeScript API wrapper for interacting with the Minecraft Server Management Protocol (MSMP) using ES modules.
# Installation
Make sure `npm` is installed on your system and run the following:
```
$ npm i msmpjs
```
# Example usage
```js
import { Client } from 'msmpjs';

const ADDRESS = 'ws://example.com';
const SECRET = 'EXAMPLE';

const server = new Client(ADDRESS, SECRET);

server.on('ready', async () => {
    console.log('Connected to server');
    
    const motd = await server.serverSettings.getMotd();
    console.log(motd);

    const allowList = await server.allowlist.addPlayers('Player');
    allowList.forEach(player => console.log(player.name));
});
server.on("playerjoined", player => {
    console.log("Player joined: ", player.name);
});
server.on('disconnected', () => console.log('Disconnected from server'));
```
# Docs
You can find detailed typedoc documentation [here](https://bioluminescence.dev/msmpjs).
# Links
- [Github](https://github.com/bioluminescencee/msmpjs)
- [npm](https://www.npmjs.com/package/msmpjs)
- [Minecraft Wiki - Minecraft Server Management Protocol](https://minecraft.wiki/w/Minecraft_Server_Management_Protocol)