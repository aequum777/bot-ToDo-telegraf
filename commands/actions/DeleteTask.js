import { users } from "../../utils/todo.js";
import { showMainKeyboard } from "../keyboard.js";

export async function DeleteTask(ctx, chat_id) {
  const task = ctx.message.text;
  const index = parseInt(task) - 1;

  users[chat_id].taskList.splice(index, 1);

  await ctx.reply(`Задача "${task}" была удалена!`, showMainKeyboard());
}