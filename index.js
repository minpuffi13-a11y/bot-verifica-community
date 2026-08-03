const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers
    ]
});

client.once('ready', () => {
    console.log(`Bot online come ${client.user.tag}`);
});

client.on('guildMemberAdd', member => {
    const { EmbedBuilder } = require('discord.js');

    const canale = member.guild.systemChannel;

    if (!canale) return;

    const embed = new EmbedBuilder()
        .setColor('Blue')
        .setTitle('🎉 Benvenuto nel server!')
        .setDescription(
            `Ciao ${member}! 👋\nSei il membro n° **${member.guild.memberCount}** del server!`
        )
        .setThumbnail(member.guild.iconURL({ dynamic: true }))
        .setTimestamp();

    canale.send({ embeds: [embed] });
});

client.login('MTUzMzY3MjQzOTUzMDEzMTUwOA.GPpfgX.YnzniPv_i07jma9Ra5n_Qmw36OaFjC91CLws_c');