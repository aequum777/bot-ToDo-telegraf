import { users } from "../../utils/todo.js";
import { showMainKeyboard } from "../keyboard.js";

export async function ShowTaskList(ctx, chat_id) {
  if (!users[chat_id].taskList || users[chat_id].taskList.length <= 0) {
    ctx.reply("Твой список пуст, бро", showMainKeyboard());
    return;
  };
  
  //.map -> создает массив && .join -> соединяет эл-ты массива в один текст 
  const ListText = users[chat_id].taskList
    .map((task, index) => {
      return `${task.done ? "✅" : "❌"} ${index + 1}. ${task.text}`;
    })
    .join('\n');
  await ctx.reply(`Вот твой список:\n${ListText}`, showMainKeyboard());
}