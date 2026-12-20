const { Client, GatewayIntentBits, AttachmentBuilder, EmbedBuilder } = require('discord.js');

const TOKEN = process.env.DISCORD_TOKEN;
const WELCOME_CHANNEL_ID = process.env.WELCOME_CHANNEL_ID;

if (!TOKEN || !WELCOME_CHANNEL_ID) {
  console.error('Set DISCORD_TOKEN and WELCOME_CHANNEL_ID in your hosting Variables.');
  process.exit(1);
}

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers],
});

client.once('ready', () => {
  console.log(`Lockdown Welcome Bot online as ${client.user.tag}`);
  client.user.setActivity('Lockdown Roleplay');
});

client.on('guildMemberAdd', async (member) => {
  try {
    const channel = await member.guild.channels.fetch(WELCOME_CHANNEL_ID);
    if (!channel || !channel.isTextBased()) {
      console.error('Configured welcome channel is missing or is not text-based.');
      return;
    }

    const banner = new AttachmentBuilder('./welcome-banner.png', {
      name: 'lockdown-welcome.png',
    });

    const embed = new EmbedBuilder()
      .setColor(0xb5162b)
      .setTitle('Welcome to Lockdown Roleplay!')
      .setDescription(
        `Welcome ${member}!\n\n` +
        'Your new journey starts here. Enjoy your stay and follow the server rules!'
      )
      .setImage('attachment://lockdown-welcome.png')
      .setFooter({ text: `Lockdown Roleplay Community • Member #${member.guild.memberCount}` })
      .setTimestamp();

    await channel.send({
      content: `Welcome to **Lockdown Roleplay**, ${member}! ❤️`,
      embeds: [embed],
      files: [banner],
      allowedMentions: { users: [member.id] },
    });
  } catch (error) {
    console.error('Welcome message failed:', error);
  }
});

client.login(TOKEN);
