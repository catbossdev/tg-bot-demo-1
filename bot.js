import { Bot } from "grammy";
import { HttpsProxyAgent } from "https-proxy-agent";
import dotenv from "dotenv";
import { SocksProxyAgent } from "socks-proxy-agent";
// 加载环境变量
dotenv.config();
// 配置代理
// const proxyUrl = "socks5://127.0.0.1:1080";
const proxyUrl = "socks://127.0.0.1:1080";
const botConfig = {};
// 只有在代理URL不为空时才使用代理
if (proxyUrl && proxyUrl.trim() !== "") {
    botConfig.client = {
        baseFetchConfig: {
            // agent: new HttpsProxyAgent(proxyUrl),
            agent: new SocksProxyAgent(proxyUrl),
        },
    };
}
const botToken = process.env.BOT_TOKEN;
if (!botToken) {
    throw new Error("BOT_TOKEN 环境变量未设置");
}
const bot = new Bot(botToken, botConfig);
console.info(botToken);
console.info(botConfig);
// 添加调试信息
bot.command("start", (ctx) => {
    console.log("收到 /start 命令");
    return ctx.reply("Welcome! Up and running.");
});
bot.on("message", (ctx) => {
    console.log("收到消息:", ctx.message?.text);
    return ctx.reply("Got another message!");
});
// 添加错误处理
bot.catch((err) => {
    console.error("Bot 错误:", err);
});
console.log("Bot 正在启动...");
bot.start();
console.log("Bot 已启动，正在监听消息...");
//# sourceMappingURL=bot.js.map