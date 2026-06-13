require("dotenv").config();

const {
    Client,
    GatewayIntentBits,
    Events,
    REST,
    Routes,
    SlashCommandBuilder
} = require("discord.js");

const client = new Client({
    intents: [GatewayIntentBits.Guilds]
});

const commands = [
    new SlashCommandBuilder()
        .setName("ping")
        .setDescription("Bot cevap verir")
        .toJSON()
];

client.once(Events.ClientReady, async () => {
    console.log("✅ giriş yaptı!");

    const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);

    try {
        await rest.put(
            Routes.applicationGuildCommands(process.env.CLIENT_ID, "1515044649671065631"),
            { body: commands }
        );

        console.log("✅ Slash komutları yüklendi!");
    } catch (error) {
        console.error(error);
    }
});

client.on(Events.InteractionCreate, async interaction => {
    if (!interaction.isChatInputCommand()) return;

    if (interaction.commandName === "ping") {
        await interaction.reply("🏓 Pong!");
    }
});

client.login(process.env.DISCORD_TOKEN);
rmdir /s /q .git