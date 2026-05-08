// replace the value below with the Telegram token you receive from @BotFather
const token = "";
const { Bot, Keyboard, InlineKeyboard } = require("grammy");

let apitoken = "69fdf726bcfeb555534503kow4d61f7";

const bot = new Bot(token); // <-- put your bot token between the "" (https://t.me/BotFather)

// const myKeyboard = new // Reply to any message with "Hi there!".
bot.command("start", async (ctx) => {
  await ctx.reply("Buyurtmani birga joylashtiramizmi? 🤗", {
    reply_markup: new Keyboard().text("⬅️ Asosiy menu"),
  });

  ctx.reply("Quyidagilardan birini tanlang", {
    reply_markup: new InlineKeyboard()
      .text("Buyurtma berish", "order")
      .row()
      .text("Biz haqimizda", "about")
      .text("Buyurtmalarim", "orders")
      .row()
      .text("filiallar", "branches")
      .row()
      .text("Fikr Bildirish", "feedbacks")
      .text("Sozlamalar", "settings"),
  });
});

bot.callbackQuery("order", (ctx) => {
  ctx.answerCallbackQuery("Nima buyrtma bersan");
  ctx.reply("Buyurtma turini tanlang", {
    reply_markup: new Keyboard()
      .text("🛵 Eltib berish")
      .text("🚶 Borib olish")
      .row()
      .text("⬅ Ortga"),
  });
});

bot.hears("🛵 Eltib berish", (ctx) => {
  ctx.reply(
    "Eltib berish uchun geo-joylashuvni jo'nating yoki manzilni tanlang",
    {
      reply_markup: new Keyboard()
        .requestLocation("lokatsiyanigni jo'nat")
        .row()
        .text("⬅ Ortga"),
    },
  );
});
bot.on(":location", async (ctx) => {
  let location = ctx.update.message.location;

  const response = await fetch(
    `https://geocode.maps.co/reverse?lat=${location.latitude}&lon=${location.longitude}&api_key=${apitoken}`,
    {},
  );

  const data = await response.json();
  const address = data.display_name || "Адрес не найден";
  ctx.reply("Shu yerdamisan o'zi" + address);
});
bot.on("message", (ctx) => ctx.reply("Hi there!"));

bot.start();
