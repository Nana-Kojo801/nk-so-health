const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;
const BASE_URL = 'https://openrouter.ai/api/v1';
const FREE_MODEL = 'mistralai/mistral-7b-instruct:free';

export async function getPregnancyTip(week, region) {
  if (!OPENROUTER_API_KEY) {
    return getFallbackTip(week);
  }

  try {
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': window.location.origin,
        'X-Title': 'NkɔsoHealth',
      },
      body: JSON.stringify({
        model: FREE_MODEL,
        messages: [{
          role: 'user',
          content: `A pregnant woman in Ghana is at week ${week} of pregnancy. Her region is ${region || 'Ghana'}. Give one warm, encouraging, culturally appropriate tip for this exact week in 2-3 sentences. Reference a common Ghanaian food or practice if relevant. Keep it simple and supportive, suitable for a mobile health app.`,
        }],
        max_tokens: 150,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || getFallbackTip(week);
  } catch (error) {
    console.warn('OpenRouter API error:', error);
    return getFallbackTip(week);
  }
}

export async function getNutritionAdvice(week, symptoms = []) {
  if (!OPENROUTER_API_KEY) {
    return getFallbackNutrition(week);
  }

  try {
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': window.location.origin,
        'X-Title': 'NkɔsoHealth',
      },
      body: JSON.stringify({
        model: FREE_MODEL,
        messages: [{
          role: 'user',
          content: `A pregnant woman in Ghana at week ${week} needs nutrition advice. ${symptoms.length > 0 ? `She reports: ${symptoms.join(', ')}.` : ''} Give 2-3 specific food recommendations using common Ghanaian foods available in local markets. Be practical and culturally relevant.`,
        }],
        max_tokens: 200,
        temperature: 0.6,
      }),
    });

    if (!response.ok) throw new Error(`API error: ${response.status}`);
    const data = await response.json();
    return data.choices?.[0]?.message?.content || getFallbackNutrition(week);
  } catch (error) {
    console.warn('OpenRouter API error:', error);
    return getFallbackNutrition(week);
  }
}

// Fallback tips when API is not available
function getFallbackTip(week) {
  const tips = {
    4: "Start taking your folic acid supplements if you haven't already. Folate helps prevent neural tube defects in your growing baby.",
    8: "It's normal to feel tired and experience morning sickness. Try eating small, frequent meals with foods like crackers and plantain to help settle your stomach.",
    12: "Time for your first antenatal visit! Make sure to bring your NHIS card. Your midwife will check your blood pressure, weight, and do blood tests.",
    16: "You may start feeling your baby move soon — this is called 'quickening'. Eat iron-rich foods like kontomire (cocoyam leaves) and beans to keep your blood healthy.",
    20: "You're halfway through your pregnancy! Continue eating a balanced diet including fish, eggs, beans, and fresh vegetables from the market.",
    24: "Stay hydrated by drinking at least 8 glasses of water daily. Kenkey or banku with fish provides excellent nutrition during this stage.",
    28: "Start counting your baby's kicks — you should feel at least 10 movements in 2 hours. If you feel less, contact your midwife.",
    32: "Begin preparing for your baby's arrival. Pack your hospital bag with: NHIS card, ID, change of clothes, and sanitary pads.",
    36: "Your baby is almost ready to meet you! Attend all remaining antenatal visits and discuss your birth plan with your midwife.",
    40: "Your due date is approaching! Watch for signs of labour: regular contractions, water breaking, or a show. Head to the facility when ready.",
  };

  const closestWeek = Object.keys(tips)
    .map(Number)
    .filter(w => w <= week)
    .sort((a, b) => b - a)[0] || 4;

  return tips[closestWeek] || tips[4];
}

function getFallbackNutrition(week) {
  if (week <= 13) {
    return "During the first trimester, focus on folate-rich foods. Eat plenty of kontomire (cocoyam leaves), beans, and avocado pear. If morning sickness is a problem, try light foods like crackers, plantain chips, or plain rice with soup.";
  }
  if (week <= 27) {
    return "Your baby is growing rapidly! Increase protein intake with eggs, beans, and fish. Eat calcium-rich foods like milk and small fish with bones. Include colourful vegetables like tomatoes, peppers, and leafy greens daily.";
  }
  return "In the final trimester, eat smaller meals more frequently as your stomach has less room. Focus on iron-rich foods like kontomire, liver (in moderation), and beans. Drink plenty of water and avoid very salty foods to reduce swelling.";
}
