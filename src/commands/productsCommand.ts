import { CallbackQueryContext, InlineKeyboard } from "grammy";
import { MyContext } from "../types.js";
import { products } from "../const/products.js";

export const productsCommand = (ctx: CallbackQueryContext<MyContext>) => {
  ctx.answerCallbackQuery();
  const productsList = products.reduce((acc, curr) => {
    return (
      acc +
      `- ${curr.name}\nЦена: ${curr.price}руб.\nОписание: ${curr.description}\n`
    );
  }, "");
  const messageText = `Все товары: \n${productsList}`;

  const keyboardButtonRows = products.map((product) => {
    return InlineKeyboard.text(product.name, `buyProduct-${product.id}`);
  });

  const keyboard = InlineKeyboard.from([
    keyboardButtonRows,
    [InlineKeyboard.text("Назад", "backToMenu")],
  ]);
  ctx.callbackQuery.message?.editText(messageText, {
    reply_markup: keyboard,
  });
};
