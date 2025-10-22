import { session, Telegraf } from "telegraf";
import { config } from "./config.js";

const bot = new Telegraf(config.telegramToken, {});
bot.use(session({
  defaultSession: () => ({}) // если сессия ещё не создана, создаём пустой объект
}));

export default bot;