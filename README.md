# Lockdown Roleplay Welcome Bot

This bot sends the included `welcome-banner.png` and a welcome message to one configured Discord channel whenever a member joins.

## 1) Create and invite the bot
1. Visit https://discord.com/developers/applications and create an application named `Lockdown Welcome Bot`.
2. Open **Bot**, create/reset the token, and keep it private.
3. Under **Privileged Gateway Intents**, enable **Server Members Intent**.
4. Open **OAuth2 > URL Generator**. Select the `bot` scope and these permissions: `View Channels`, `Send Messages`, `Embed Links`, `Attach Files`.
5. Open the generated invite URL and add the bot to Lockdown Roleplay.

## 2) Copy the welcome channel ID
1. In Discord, enable **User Settings > Advanced > Developer Mode**.
2. Right-click your `#welcome` channel and choose **Copy Channel ID**.
3. Ensure the bot can view and send messages in that channel.

## 3) Deploy 24/7 with Railway
1. Upload `main.js`, `package.json`, and `welcome-banner.png` to a GitHub repository.
2. Create a project at https://railway.com and deploy from that GitHub repository.
3. In the Railway service's **Variables**, add:
   - `DISCORD_TOKEN` = your Discord bot token
   - `WELCOME_CHANNEL_ID` = the copied welcome channel ID
4. Deploy. The start command is `npm start` (already configured in `package.json`).
5. Check deployment logs for `Lockdown Welcome Bot online`.

Railway hosting may incur charges. Check its current pricing and usage limits. Keep the service running for continuous availability.

## Notes
- Do not share your bot token or commit it to GitHub.
- The bot posts only to the single channel ID in `WELCOME_CHANNEL_ID`.
- If it does not welcome new members, check Server Members Intent, the channel ID, and the bot's channel permissions.
