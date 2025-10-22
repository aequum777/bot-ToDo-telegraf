//import main bot
import bot from "./botistance.js";

// additional => дополнительное
import "./commands/start.js";
import "./commands/help.js";

import { users } from "./utils/todo.js";
// commands (keyboards)
import { showMainKeyboard } from "./commands/keyboard.js";

// functions
import { ShowTaskList } from "./commands/actions/ShowTask.js";
import { AddTaskList } from "./commands/actions/AddTask.js";
import { CompleteTask } from "./commands/actions/CompleteTask.js";
import { ChangeTask } from "./commands/actions/ChangeTask.js";
import { DeleteTask } from "./commands/actions/DeleteTask.js";
import { CheckTaskList } from "./commands/actions/СheckTaskList.js";

// bot structure
// { id: {taskList: [ {text, done}, {} ]}}

bot.on('message', async (ctx) => {
  const chat_id = ctx.chat.id;
  const button_user = ctx.message.text;
  const user = users[chat_id];

  switch (ctx.session.step) {

    case "waitingForAddTask":
      //добавляем задачу
      await AddTaskList(ctx, chat_id);
      await ShowTaskList(ctx, chat_id);
      //перестаем обрабатывать сообщения
      ctx.session.step = null;
      return;

    case "waitingForTaskDone":
      await CompleteTask(ctx, chat_id);
      await ShowTaskList(ctx, chat_id);

      ctx.session.step = null;
      return;

    case "waitingForDeleteTask":
      await DeleteTask(ctx, chat_id);
      await ShowTaskList(ctx, chat_id);

      ctx.session.step = null;
      return;
    case "waitingForIndexChange":
      // сохраняем индекс в session
      ctx.session.editIndex = parseInt(ctx.message.text) - 1;
      ctx.session.step = "waitingForNewText";

      await ctx.reply("Какая теперь это будет задача?");
      return;
    case "waitingForNewText":
      await ChangeTask(ctx, chat_id);
      await ShowTaskList(ctx, chat_id);

      ctx.session.step = null;
      return;
  }

  if (button_user == "📋 Список задач") {
    if (!user || user.taskList.length <= 0) {
      ctx.reply("У тебя нет задач, дуралей", showMainKeyboard());
    }
    else {
      await ShowTaskList(ctx, chat_id);
    }
  }
  else if (button_user == "➕ Добавить задачу") {
    // #IMPORTANT необязательная провека (когда бд будет то норма)
    if (!users[chat_id] || !users[chat_id].taskList) {
      // создаем для юзера список
      users[chat_id] = { taskList: [] };
    }

    ctx.session.step = "waitingForAddTask";

    return await ctx.reply("напиши задачу, которую хочешь добавить");
  }
  else if (button_user == "✅ Выполнить") {
    if (await CheckTaskList(ctx, chat_id) == false) {
      return
    }
    
    ctx.session.step = "waitingForTaskDone";
    return await ctx.reply("Какая задача выполнена? (Написать нужно цифру)");
  }
  else if (button_user == "🔧 изменить задачу") {
    if (await CheckTaskList(ctx, chat_id) == false) {
      return
    }
    
    ctx.session.step = "waitingForIndexChange";
    return await ctx.reply("Какую задачу ты хочешь изменить братишка?",);
  }
  else if (button_user == "🗑️ Удалить задачу") {
    if (await CheckTaskList(ctx, chat_id) == false) {
      return
    }
    
    ctx.session.step = "waitingForDeleteTask";
    return await ctx.reply("Какую задачу ты желаешь удалить? (напиши необходимую цифру)");
  } else {
    ctx.reply("я не понимаю что ты хочешь от меня! 😡");
  };
})
bot.launch();
