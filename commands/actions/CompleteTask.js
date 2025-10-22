import { users } from "../../utils/todo.js";
import { showMainKeyboard } from "../keyboard.js";

export async function CompleteTask(ctx, chat_id) {
  // -1 поскольку у нас массив начинается с 0 arr[0] -> первый эл-т
  const index = parseInt(ctx.message.text) - 1;

  // сохраняем то что было написано
  users[chat_id].taskList[index].done = true;
  const task_complete = users[chat_id].taskList[index].text;

  await ctx.reply(`Задача ${index + 1} "${task_complete}" -> была выполнена ✅`, showMainKeyboard());
}