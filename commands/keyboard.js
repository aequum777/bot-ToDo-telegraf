import { Markup } from "telegraf";

export const showMainKeyboard = () => {
    return Markup.keyboard([
          [{text: "📋 Список задач"},],
          [{text: "🗑️ Удалить задачу"}, {text: "➕ Добавить задачу"}],
          [{text: "🔧 изменить задачу"}, {text: "✅ Выполнить"}]
        ])
        .resize()
        .oneTime();
};



