import { users } from "../../utils/todo.js";
import { showMainKeyboard } from "../keyboard.js";
  // {id: [ {}, {} ] }
  // {id: [taskList]}
export async function AddTaskList (ctx, chat_id) {
    const newText = ctx.message.text;
    users[chat_id].taskList.push({text: newText, done: false});
    await ctx.reply(`Задача "${newText}" была добавлена!`, showMainKeyboard());
}