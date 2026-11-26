const TOKEN = process.env.BOT_TOKEN;
const RECEIVER = process.env.RECEIVER_ID || "6354732221";

if (!TOKEN) {
  throw new Error("BOT_TOKEN is missing");
}

const messages = [
  "صباح الخير، أتمنى يكون يومك جميلًا.",
  "بعض التفاصيل الصغيرة تصنع فرقًا كبيرًا.",
  "أتمنى أن تجد اليوم شيئًا يجعلك تبتسم.",
  "خذ الأمور بهدوء، وامنح نفسك بعض الراحة.",
  "ليلتك هادئة وقلبك مطمئن.",
  "هناك أشخاص يجعلون للحياة معنى أجمل.",
  "أتمنى أن تحمل لك الساعات القادمة أخبارًا جميلة.",
  "لا تنسَ أن تهتم بنفسك وسط انشغالاتك."
];

async function main() {
  const now = new Date();
  const yemenTime = new Date(now.getTime() + 3 * 60 * 60 * 1000);

  const month = yemenTime.getUTCMonth() + 1;
  const day = yemenTime.getUTCDate();

  let message;

  if (month === 9 && day === 16) {
    message = "كل عام وأنت بخير. أتمنى لك عامًا مليئًا بالسعادة والنجاح. 🌙";
  } else {
    const index =
      (day * 7 + month * 11 + yemenTime.getUTCHours()) % messages.length;

    message = messages[index];
  }

  const response = await fetch(
    `https://api.telegram.org/bot${TOKEN}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: RECEIVER,
        text: message
      })
    }
  );

  const result = await response.json();

  if (!result.ok) {
    throw new Error(result.description);
  }

  console.log("MOON: Message sent successfully 🌙");
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
