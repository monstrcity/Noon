const TOKEN = process.env.BOT_TOKEN;
const RECEIVER = process.env.RECEIVER_ID || "6354732221";

if (!TOKEN) {
  throw new Error("BOT_TOKEN is missing from GitHub Secrets");
}

const messages = [
  "أحيانًا أفكر كيف بعض التفاصيل الصغيرة تقدر تغيّر مزاج يوم كامل.",
  "أتمنى يكون يومك خفيفًا، وألا يشغلك شيء عن الأشياء اللي تحبها.",
  "فيه رسائل ما تحتاج مناسبة، يكفي أنها جاءت في وقتها.",
  "بعض الأشخاص وجودهم وحده يجعل اليوم ألطف.",
  "لا تنسَ أن تمنح نفسك بعض الهدوء وسط انشغالاتك.",
  "أحب فكرة أن رسالة بسيطة ممكن ترسم ابتسامة على وجه شخص.",
  "أتمنى لك يومًا يشبه الأشياء التي تحبها.",
  "خذ وقتك، لا شيء يستحق أن تخسر راحتك من أجله.",
  "أحيانًا أجمل ما في اليوم لحظة هدوء غير متوقعة.",
  "أتمنى أن تحمل لك الساعات القادمة شيئًا جميلًا.",
  "ليس كل شيء يحتاج تفسيرًا، بعض اللحظات يكفي أن نعيشها.",
  "أتمنى أن تكون بخير، حتى في الأيام التي لا تسير كما تريد.",
  "هناك تفاصيل بسيطة تستحق الامتنان.",
  "لا تجعل ازدحام اليوم ينسيك نفسك.",
  "ليلتك هادئة وقلبك مرتاح."
];

const birthdayMessage =
  "كل عام وأنت بخير. أتمنى لك عامًا مليئًا بالراحة والنجاح والأيام الجميلة. 🌙";

async function sendMessage(text) {
  const response = await fetch(
    `https://api.telegram.org/bot${TOKEN}/sendMessage`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        chat_id: RECEIVER,
        text: text
      })
    }
  );

  const result = await response.json();

  if (!response.ok || !result.ok) {
    throw new Error(result.description || "Telegram sending failed");
  }

  console.log("MOON: Message sent successfully 🌙");
}

async function main() {
  const now = new Date();

  // توقيت اليمن UTC+3
  const yemenTime = new Date(now.getTime() + 3 * 60 * 60 * 1000);

  const month = yemenTime.getUTCMonth() + 1;
  const day = yemenTime.getUTCDate();

  if (month === 9 && day === 16) {
    await sendMessage(birthdayMessage);
    return;
  }

  const index =
    (day * 7 + month * 11 + yemenTime.getUTCHours()) % messages.length;

  await sendMessage(messages[index]);
}

main().catch(error => {
  console.error("MOON ERROR:", error.message);
  process.exit(1);
});