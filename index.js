const {
    Client,
    GatewayIntentBits,
    EmbedBuilder,
    ButtonBuilder,
    ButtonStyle,
    ActionRowBuilder
} = require("discord.js");

require("dotenv").config();


// ======================
// SERVER HTTP PER RENDER
// ======================

const http = require("http");

const PORT = process.env.PORT || 10000;

http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/plain"
    });

    res.end("Bot online");
}).listen(PORT, "0.0.0.0", () => {
    console.log(`🌐 Porta aperta: ${PORT}`);
});


// ======================
// CLIENT DISCORD
// ======================

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers
    ]
});


const CANALE_VERIFICA = "1533676266098524260";
const RUOLO_VERIFICATO = "1533678097872715786";


// ======================
// BOT ONLINE
// ======================

client.once("clientReady", async () => {

    console.log(`✅ Bot online: ${client.user.tag}`);

    const canale = client.channels.cache.get(CANALE_VERIFICA);

    if (!canale) {
        console.log("❌ Canale verifica non trovato");
        return;
    }


    const embed = new EmbedBuilder()
        .setTitle("🔐 Verifica Account")
        .setDescription(
            "Premi il pulsante qui sotto per completare la verifica e ricevere l'accesso al server."
        )
        .setColor("Green");


    const bottone = new ButtonBuilder()
        .setCustomId("verifica")
        .setLabel("✅ Verificami")
        .setStyle(ButtonStyle.Success);


    const row = new ActionRowBuilder()
        .addComponents(bottone);


    await canale.send({
        embeds: [embed],
        components: [row]
    });


    console.log("✅ Pannello verifica inviato");

});


// ======================
// VERIFICA PULSANTE
// ======================

client.on("interactionCreate", async interaction => {

    if (!interaction.isButton()) return;


    if (interaction.customId === "verifica") {


        const ruolo = interaction.guild.roles.cache.get(RUOLO_VERIFICATO);


        if (!ruolo) {
            return interaction.reply({
                content: "❌ Ruolo non trovato.",
                ephemeral: true
            });
        }


        if (interaction.member.roles.cache.has(RUOLO_VERIFICATO)) {
            return interaction.reply({
                content: "✅ Sei già verificato!",
                ephemeral: true
            });
        }


        await interaction.member.roles.add(ruolo);


        await interaction.reply({
            content: "✅ Verifica completata! Hai ricevuto il ruolo.",
            ephemeral: true
        });

    }

});


// ======================
// LOGIN
// ======================

client.login(process.env.TOKEN);