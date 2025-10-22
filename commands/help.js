import bot from "../botistance.js";
import { users } from "../utils/todo.js";

//import functions
import { showMainKeyboard } from "./keyboard.js";
import { ShowTaskList } from "./actions/ShowTask.js";
import { CheckTaskList } from "./actions/СheckTaskList.js";

bot.help((ctx) => (
  ctx.reply(`
    вот такие задачи я выполняю,бро\n
    /start - начать со мной диалог, малыш\n
    /addTask - добавить запись в твой листок\n
    /deleteTask - удалить запись\n
    /changeTask - изменить запись\n
    /compteleTask - Задание выполнено\n
    /showTaskList - показать свои записи`
  )
));

// processing user text
const commands = {
  "showTaskList": async (ctx) => {
    if (!users[ctx.chat.id] || users[ctx.chat.id].taskList.length <= 0) {
      return ctx.reply("У тебя нет задач, дуралей", showMainKeyboard());
    }
    else {
      return await ShowTaskList(ctx, ctx.chat.id);
    }
  },
  "addTask": async (ctx) => {
    if (!users[ctx.chat.id] || !users[ctx.chat.id].taskList) {
      // создаем для юзера список
      users[ctx.chat.id] = { taskList: [] };
    }

    ctx.session.step = "waitingForAddTask";
    return await ctx.reply("напиши задачу, которую хочешь добавить");
  },
  "compteleTask": async (ctx) => {
    if (await CheckTaskList(ctx, ctx.chat.id) == false) {
      return;
    };
    
    ctx.session.step = "waitingForTaskDone";
    return await ctx.reply("Какая задача выполнена? (Написать нужно цифру)");
  },
  "changeTask": async (ctx) => {
    if (await CheckTaskList(ctx, ctx.chat.id) == false) {
      return;
    }
    
    ctx.session.step = "waitingForIndexChange";

    return await ctx.reply("Какую задачу ты хочешь изменить братишка?",);
  },
  "deleteTask": async (ctx) => {
    if (await CheckTaskList(ctx, ctx.chat.id) == false) {
      return;
    }
    
    ctx.session.step = "waitingForDeleteTask";

    return await ctx.reply("Какую задачу ты желаешь удалить? (напиши необходимую цифру)");
  },
}

// expand each commands
for (const [key, handler] of Object.entries(commands)) {
  bot.command(key, handler);
}
// bot.command("changeTask", { код, который будет выполняться})