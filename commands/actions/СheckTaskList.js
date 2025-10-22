import { users } from "../../utils/todo.js";
import { showMainKeyboard } from "../keyboard.js";

export async function CheckTaskList(ctx, chat_id) {
  if (!users[chat_id] || !users[chat_id].taskList) {
    // создаем для юзера список
    users[chat_id] = { taskList: [] };
    return await ctx.reply("Твой список пуст, бро", showMainKeyboard());
  }
  else if (users[chat_id].taskList.length == 0) {
    await ctx.reply("У тебя нет задач которыми ты можешь манипулировать", showMainKeyboard());
    return false; 
  }
  

}