const { 
  Client, 
  GatewayIntentBits, 
  EmbedBuilder, 
  ActionRowBuilder, 
  ButtonBuilder, 
  ButtonStyle, 
  Events 
} = require('discord.js');
require('dotenv').config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.DirectMessages
  ]
});

client.once(Events.ClientReady, () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

// Slash command: /verify (server)
client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'verify') {
    const embed = new EmbedBuilder()
      .setTitle('Welcome to Steal A Brainrot Rewards | ✨EVENT✨')
      .setDescription(
        'Click the button below to **Verify with RoVer** and gain access to the rest of the server.'
      )
      .setColor(0x00FF00)
      .setTimestamp();

    const verifyButton = new ButtonBuilder()
      .setLabel('Verify with RoVer')
      .setStyle(ButtonStyle.Success)
      .setCustomId('server_verify_button');

    const helpButton = new ButtonBuilder()
      .setLabel('Need Help?')
      .setStyle(ButtonStyle.Link)
      .setURL('https://youtu.be/NBio9CaQqJs?si=ZGPE3axn4dFQKPnN');

    const row = new ActionRowBuilder().addComponents(verifyButton, helpButton);

    await interaction.reply({ embeds: [embed], components: [row] });
  }

  // Handle button clicks (server or DM)
  if (interaction.isButton()) {
    if (interaction.customId === 'server_verify_button' || interaction.customId === 'dm_verify_button') {
      const replyEmbed = new EmbedBuilder()
        .setColor(0x00FF00)
        .setDescription(
          `You are not verified with **RoVer!**\n\nYou can verify by going to [**this link**](https://ro-verify-sabtraders.netlify.app/)`
        );

      await interaction.reply({ embeds: [replyEmbed], ephemeral: true });
    }
  }
});

// DM new members when they join
client.on(Events.GuildMemberAdd, async (member) => {
  try {
    const dmEmbed = new EmbedBuilder()
      .setColor(0x00FF00)
      .setTitle('Hello!')
      .setDescription(
        'You must have the @Verified role to join this community.\n\nClick on the green button below to verify yourself and get access.'
      );

    const verifyButton = new ButtonBuilder()
      .setLabel('Verify with RoVer')
      .setStyle(ButtonStyle.Success)
      .setCustomId('dm_verify_button');

    const helpButton = new ButtonBuilder()
      .setLabel('Need Help?')
      .setStyle(ButtonStyle.Link)
      .setURL('https://youtu.be/NBio9CaQqJs?si=ZGPE3axn4dFQKPnN');

    const row = new ActionRowBuilder().addComponents(verifyButton, helpButton);

    await member.send({ embeds: [dmEmbed], components: [row] });
  } catch (error) {
    console.log(`❗ Could not DM ${member.user.tag}`);
  }
});

client.login(process.env.TOKEN);