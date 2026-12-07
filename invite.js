const restaurants = [
  {
    district: '赤柱', name: 'Pane e Latte', cuisine: '海邊意大利餐廳', address: '赤柱市場道 25 號',
    photo: 'stanley', alt: '落地窗掛住白色薄紗，木椅圍住小圓枱', credit: '相片：Pane e Latte',
    mood: '粉色牆、薄紗窗簾同一張張小圓枱。食飯之前，我想同你去赤柱海旁行一陣，再返入嚟慢慢食甜品。',
    title: '聖誕晚餐', note: '每人揀一款前菜、一款主菜同一款甜品。',
    courses: [
      ['前菜', '龍蝦濃湯、布袋芝士配巴馬火腿、意式凍肉拼盤、番茄雅枝竹沙律'],
      ['主菜', '烤火雞、松露卡邦尼意粉、大蝦意粉、澳洲西冷牛扒、烤三文魚'],
      ['甜品', '紅絲絨聖誕樹幹蛋糕、提拉米蘇（睇當日供應）']
    ],
    times: ['18:00','18:15','18:30','19:45','20:00','20:15','20:30'], preferred: '18:30'
  },
  {
    district: '銅鑼灣', name: 'Casa 218', cuisine: '西班牙小食館', address: '銅鑼灣告士打道 218 號地下',
    photo: 'casa', alt: '玻璃櫃陳列住西班牙小食，吧枱後面係木色招牌', credit: '相片：Casa 218',
    mood: '入門就見到玻璃櫃擺滿西班牙小食，吧枱後面掛住酒樽。可以叫幾碟 tapas 交換食，再一人一羹分個海鮮飯。',
    title: '西班牙單點菜式', note: '平安夜餐牌仲未確認，呢幾款係平日餐牌精選。',
    courses: [
      ['小碟分享', '蒜香蝦、西班牙薯仔蛋餅、火腿忌廉炸丸子、蜂蜜脆炸茄子'],
      ['西班牙飯', '海鮮飯、雞肉辣肉腸飯、雜菜飯'],
      ['甜品', '西班牙油條、加泰隆尼亞焦糖吉士、西班牙芝士蛋糕']
    ],
    times: Array.from({length:18}, (_, i) => String(18 + Math.floor(i / 4)) + ':' + ['00','15','30','45'][i % 4]), preferred: '19:00'
  },
  {
    district: '上環', name: 'El Vaso de Oro', cuisine: '街角西班牙酒館', address: '上環西街 44 號地下',
    photo: 'sheung-wan', alt: '西街紅磚舖面敞開，望入去係暖燈同一排木吧櫈', credit: '相片：OpenRice',
    mood: '西街斜路上面，紅磚門面打開就見到一排木吧櫈。想同你喺呢間細細嘅酒館飲杯酒，叫啲熱辣辣嘅小食慢慢傾。',
    title: '節日試菜精選', note: '以下係 11 月 30 日節日試菜夜嘅菜式，12 月 24 日供應仲未確認。',
    courses: [
      ['小碟分享', '藍鰭吞拿魚他他、加利西亞式八爪魚、蒜香蝦配薯仔流心蛋'],
      ['主菜', '塞哥維亞式烤乳豬、白酒蒜香青汁多寶魚、鮮蟹海鮮湯汁燴飯'],
      ['甜品', '西班牙油條配黑朱古力慕絲']
    ],
    times: ['18:00','20:30'], preferred: '18:00'
  }
];
const el = id => document.getElementById(id);
let current = 0;
const chosenTimes = restaurants.map(place => place.preferred);
function openPlace(index) {
  current = index;
  const place = restaurants[index];
  for (const [i, btn] of [...el('places').children].entries()) {
    btn.setAttribute('aria-pressed', String(index === i));
  }
  el('answer').hidden = true;
  el('feature').hidden = false;
  el('scene').src = 'photos/' + place.photo + '.webp';
  el('scene').alt = place.alt;
  for (const key of ['name','credit','cuisine','mood','address','note']) el(key).textContent = place[key];
  el('menutitle').textContent = place.title;
  el('courses').replaceChildren();
  for (const [group, dishes] of place.courses) {
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = group;
    dd.textContent = dishes;
    el('courses').append(dt, dd);
  }
  el('time').replaceChildren(...place.times.map(t => new Option(t, t)));
  el('time').value = chosenTimes[index];
}
restaurants.forEach((place, i) => {
  const btn = document.createElement('button');
  btn.textContent = place.district;
  btn.addEventListener('click', () => openPlace(i));
  el('places').append(btn);
});
el('time').addEventListener('change', () => chosenTimes[current] = el('time').value);
el('choose').addEventListener('click', () => {
  const place = restaurants[current];
  el('message').textContent = '魚叔叔，平安夜我想同你去' + place.district + ' ' + place.name + '，' + chosenTimes[current] + ' 食飯，好唔好呀？♡';
  el('feature').hidden = true;
  el('answer').hidden = false;
  el('status').textContent = '';
  el('answer').focus();
});
el('back').addEventListener('click', () => {
  openPlace(current);
  el('places').children[current].focus();
});
el('send').addEventListener('click', async () => {
  const text = el('message').textContent;
  if (navigator.share) {
    try { await navigator.share({text}); return; }
    catch (error) { if (error.name === 'AbortError') return; }
  }
  try {
    await navigator.clipboard.writeText(text);
    el('status').textContent = '已複製，可以貼俾魚叔叔喇。';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(el('message'));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    el('status').textContent = '已選取回覆，撳「複製」再貼俾魚叔叔。';
  }
});
openPlace(0);
