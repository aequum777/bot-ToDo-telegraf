import bot from "../botistance.js";
import { showMainKeyboard } from "./keyboard.js";

import { users } from "../utils/todo.js";

bot.start(async (ctx) => {
  const chat_id = ctx.chat.id;
  await ctx.reply("Приветствую тебя нищета, делаем сегодня грязь.\nТы создаешь список, я ⇒ обрабатываю", 
    showMainKeyboard());

  // создаем для юзера список
  if (users[chat_id]?.taskList == undefined) {
    users[chat_id] = { taskList: [] };
  }
});
