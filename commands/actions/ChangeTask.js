import { users } from "../../utils/todo.js";
import { showMainKeyboard } from "../keyboard.js";

export async function ChangeTask(ctx, chat_id) {
  const index = ctx.session.editIndex;
  const newText = ctx.message.text;

  users[chat_id].taskList[index] = {text: newText, done: false};
  await ctx.reply(`Теперь твоя задача под номером ${index} => "${newText}"!`, showMainKeyboard());
}