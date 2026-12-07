import { useCallback, useEffect, useState } from 'react'
import './App.css'

const techniques = [
  { he: 'שפה רגשית', en: 'Emotional language', detail: 'עוררות כעס, פחד או רגשות חזקים', icon: '◉', color: 'red' },
  { he: 'חוסר עקביות', en: 'Incoherence', detail: 'טענות לא עקביות או סותרות', icon: '⌁', color: 'violet' },
  { he: 'דיכוטומיה כוזבת', en: 'False dichotomy', detail: 'הצגת שתי אפשרויות כאילו הן היחידות', icon: '⇄', color: 'amber' },
  { he: 'שעיר לעזאזל', en: 'Scapegoating', detail: 'הטלת אשמה מפושטת על אדם או קבוצה', icon: '◎', color: 'cyan' },
  { he: 'תקיפה אישית', en: 'Ad hominem', detail: 'פגיעה בדובר במקום דיון בטיעון', icon: '↗', color: 'pink' },
]

const hypotheses = [
  { id: 'H1', studies: 'מחקרים 1–6', text: 'זיהוי טוב יותר של הטכניקה בפוסטים מניפולטיביים לעומת ניטרליים', icon: '⌕' },
  { id: 'H2', studies: 'מחקרים 1–5', text: 'ביטחון גבוה יותר בהערכת המניפולציה', icon: '◌' },
  { id: 'H3', studies: 'מחקרים 1–6', text: 'הבחנה טובה יותר באמינות הפוסטים', icon: '◇' },
  { id: 'H4', studies: 'מחקרים 1–6', text: 'הבחנה טובה יותר בכוונות לשתף סוגי פוסטים', icon: '↗' },
  { id: 'H5', studies: 'מחקר 7', text: 'ביוטיוב: זיהוי נכון יותר של טכניקת המניפולציה', icon: '▶' },
]

const researchOutcomes = [
  { icon: 'target', title: 'זיהוי מניפולציות', description: 'הבחנה בין פוסטים מניפולטיביים לפוסטים ניטרליים.' },
  { icon: 'confidence', title: 'ביטחון בזיהוי', description: 'מידת הביטחון של המשתתפים בהערכת טכניקת המניפולציה.' },
  { icon: 'credibility', title: 'הערכת אמינות', description: 'הבחנה במידת המהימנות הנתפסת של הפוסטים.' },
  { icon: 'share', title: 'כוונת שיתוף', description: 'הבחנה בין תוכן מניפולטיבי לניטרלי בנכונות לשתף אותו.' },
]

const outcomeRows = [
  { name: 'שפה רגשית', values: [0.49, 0.50, 0.25, 0.21], sig: [true, true, true, true] },
  { name: 'חוסר עקביות', values: [0.62, 0.04, 0.19, 0.10], sig: [true, false, true, false] },
  { name: 'דיכוטומיה כוזבת', values: [0.68, 0.48, 0.32, 0.22], sig: [true, true, true, true] },
  { name: 'שעיר לעזאזל', values: [0.28, 0.35, 0.10, 0.11], sig: [true, true, false, false] },
  { name: 'תקיפה אישית', values: [0.45, 0.24, 0.19, 0.19], sig: [true, true, true, true] },
]

const slides = [
  {
    chapter: 'פתיחה',
    title: 'חיסון פסיכולוגי',
    subtitle: 'עמידות למידע מטעה ברשתות חברתיות',
    note: 'המחקר בוחן האם אפשר להכין אנשים מראש לזהות טכניקות נפוצות של מניפולציה, ולא רק להפריך טענה מסוימת לאחר שהופצה.',
    theme: 'cover',
  },
  {
    chapter: 'נקודת המוצא',
    title: 'להגיב אחרי ההטעיה או להתכונן לפניה?',
    subtitle: 'המחקר משווה בין תיקון בדיעבד לבין מניעה מראש.',
    note: 'Debunking הוא בדיקה ותיקון לאחר הפצה. Prebunking מלמד לזהות מראש שיטות הטעיה שעשויות לחזור גם בנושאים אחרים.',
    theme: 'compare',
  },
  {
    chapter: 'רקע',
    title: 'תיקון מידע מטעה אינו תמיד מספיק',
    subtitle: 'ארבעה חסמים להתמודדות עם מידע שכבר הופץ.',
    note: 'לא כל מי שנחשף למידע מטעה ייחשף לתיקון; קשה לבסס אמון בבדיקות עובדות; מידע מופרך עשוי להמשיך להשפיע; וקשה לתת מענה פרטני לכל טענה ולכל משתמש.',
    theme: 'barriers',
  },
  {
    chapter: 'מסגרת תיאורטית',
    title: 'איך פועל חיסון פסיכולוגי?',
    subtitle: '',
    note: 'המסגרת כוללת שני רכיבים מרכזיים, אזהרה מוקדמת (forewarning) וחשיפה מוחלשת עם הפרכה מקדימה (microdose plus refutation). חוסן פסיכולוגי הוא התוצאה המיועדת, כלומר זיהוי טוב יותר של ניסיונות שכנוע דומים.',
    theme: 'flow',
  },
  {
    chapter: 'מטרה ושאלת המחקר',
    title: 'האם סרטונים קצרים יכולים לחזק עמידות למניפולציות?',
    subtitle: '',
    note: 'המחקרים בחנו ארבעה מדדי תוצאה: זיהוי פוסטים מניפולטיביים לעומת ניטרליים, ביטחון בהערכת הטכניקה, אמינות נתפסת וכוונת שיתוף.',
    theme: 'aim',
  },
  {
    chapter: 'ההתערבות',
    title: 'חמש טכניקות מניפולציה',
    subtitle: 'כל אחד מחמשת סרטוני החיסון התמקד בטכניקה אחת.',
    note: 'הטכניקות שהוצגו הן שפה רגשית, חוסר עקביות, דיכוטומיה כוזבת, שעיר לעזאזל ותקיפה אישית. הדוגמאות בסרטונים היו בדיוניות והומוריסטיות.',
    theme: 'techniques',
  },
  {
    chapter: 'ההתערבות',
    title: 'מה כלל סרטון חיסון?',
    subtitle: 'דוגמאות קצרות, בדיוניות והומוריסטיות שנועדו להפחית תגובות מגננה פוליטיות.',
    note: 'המאמר מתאר את סדר הסרטון כך: אזהרה מוקדמת, הפרכה מקדימה של טכניקת המניפולציה, ולבסוף דוגמה מוחלשת, בדיונית והומוריסטית. תרשים זה משקף את סדר השלבים.',
    theme: 'video',
  },
  {
    chapter: 'מערך המחקר',
    title: 'שבעה מחקרים שנרשמו מראש',
    subtitle: 'שישה ניסויים מבוקרים וניסוי שדה אחד ביוטיוב.',
    note: 'המצגת המקורית מדווחת 5,416 במחקרים 1–5, 1,068 במחקר 6, 22,632 במחקר 7, וסך של 29,096. קיימת אי־התאמה בין המספרים המדווחים: 5,416 + 1,068 + 22,632 = 29,116; תקציר המאמר מדווח n=6,464 לששת הניסויים המבוקרים, בעוד שבגוף המאמר מפורטים n=5,416 ו־n=1,068. השקף משמר את המספרים כפי שדווחו במצגת המקור ואינו מיישב את הפער בניחוש.',
    theme: 'timeline',
  },
  {
    chapter: 'שיטה · מחקרים 1–6',
    title: 'ניסוי מבוקר בהקצאה אקראית',
    note: 'הניסויים השתמשו במערך Posttest-only: קבוצת החיסון צפתה בסרטון של כ־90 שניות, קבוצת הביקורת בסרטון ניטרלי באורך דומה; לאחר מכן המשתתפים העריכו פוסטים מדומים ומילאו שאלון.',
    theme: 'experiment',
  },
  {
    chapter: 'חומרי הניסוי',
    title: 'מה ראו המשתתפים?',
    subtitle: 'פוסטים מניפולטיביים ולצידם נוסחים ניטרליים מותאמים.',
    note: 'לכל מחקר הוכנו 20 גירויים — עשרה זוגות של פוסט מניפולטיבי ומקבילו הניטרלי, בממוצע חמישה מכל סוג. לכל משתתף הוצגו עשרה פוסטים. פרטי המקור הוסתרו כדי לצמצם הטיות הנובעות מזהות הכותב.',
    theme: 'stimuli',
  },
  {
    chapter: 'מדדי התוצאה',
    title: 'מה בדיוק נמדד?',
    subtitle: 'ארבעה מדדי תוצאה שנבדקו בניסויים 1–5.',
    note: 'המשתתפים דירגו אם הפוסט כולל את הטכניקה, את הביטחון בשיפוט, את אמינות הפוסט ואת כוונת השיתוף. Discernment מתייחס ליכולת להבחין בין פוסטים מניפולטיביים לניטרליים; במאמר הוא מוגדר לתוצאות הזיהוי, האמינות והשיתוף, אך לא למדד הביטחון.',
    theme: 'measures',
  },
  {
    chapter: 'השערות המחקר',
    title: 'חמש השערות שנרשמו מראש',
    subtitle: 'ארבע השערות לניסויי המעבדה ואחת לניסוי השדה.',
    note: 'H1: שיפור בזיהוי הטכניקה (מחקרים 1–6). H2: ביטחון גבוה יותר בהערכת מניפולציה (1–5). H3: הבחנה טובה יותר באמינות (1–6). H4: הבחנה טובה יותר בכוונות שיתוף (1–6). H5: זיהוי נכון יותר של הטכניקה בניסוי יוטיוב (7).',
    theme: 'hypotheses',
  },
  {
    chapter: 'תוצאות · מחקרים 1–5',
    title: 'ההשפעה על ארבעת המדדים',
    subtitle: "גודל האפקט לפי טכניקת מניפולציה (Cohen's d)",
    note: 'האיור הוא ייצוג מחדש של הערכים בטבלה בשקף המקור; הוא אינו צילום של Figure 2. סדר המדדים: זיהוי טכניקה, ביטחון, אמינות וכוונת שיתוף. סימון × מציין שהערך לא היה מובהק לפי טבלת המקור.',
    theme: 'results',
  },
  {
    chapter: 'תוצאות · מחקרים 1–5',
    title: 'מה הצליח ואיפה לא נמצאה מובהקות?',
    subtitle: 'זיהוי הטכניקה השתפר בכל חמשת הניסויים.',
    note: 'בטבלה המקורית סימן ✓ מציין p<0.05 ו־× מציין תוצאה שאינה מובהקת. בסך הכול 16 מתוך 20 מבחני תוצאה היו מובהקים. ערכי Cohen’s d מוצגים לפי חמש הטכניקות וארבעת המדדים.',
    theme: 'matrix',
  },
  {
    chapter: 'העמקה · מחקר 3',
    title: 'דיכוטומיה כוזבת: האפקט הגדול ביותר בזיהוי',
    subtitle: 'הצגת שתי אפשרויות כאילו אין אפשרויות נוספות.',
    note: 'גודל האפקט על זיהוי דיכוטומיה כוזבת במחקר 3 היה d=0.68 — הגבוה מבין ערכי הזיהוי בטבלת המחקרים 1–5. הדוגמה המילולית בשקף המקור לקוחה מפריטי מחקר 7, ולא מהניסוי השלישי.',
    theme: 'example',
  },
  {
    chapter: 'שחזור · מחקר 6',
    title: 'שחזור והחלפת סדר השאלות',
    subtitle: 'ניסוי חוזר עם 1,068 משתתפים חדשים, לאחר כשנה.',
    note: 'המצגת מדווחת על האפקטים הבאים: זיהוי טכניקה 0.67, הבחנת אמינות 0.44 והבחנת שיתוף 0.34. לא נמצאה אינטראקציה מובהקת בין סדר השאלות לאפקט החיסון (p>0.351).',
    theme: 'replication',
  },
  {
    chapter: 'ניסוי שדה · מחקר 7',
    title: 'האם זה עובד מחוץ לניסוי מבוקר?',
    subtitle: 'שני סרטוני חיסון הוצגו כמודעות ביוטיוב.',
    note: 'כ־5.4 מיליון משתמשים נחשפו להצגת המודעה; 967,347 צפו לפחות 30 שניות; 22,632 השיבו לשאלת המבחן. קבוצת החיסון כללה 11,432 משיבים וקבוצת הביקורת 11,200. כל משתתף ענה על פריט אחד בלבד בתוך 24 שעות מהחשיפה.',
    theme: 'youtube',
  },
  {
    chapter: 'ממצאים · מחקר 7',
    title: 'שיפור מובהק — אך קטן בגודלו',
    subtitle: 'זיהוי מניפולציות השתפר בממוצע בכ־5%.',
    note: 'השיפור הממוצע היה כ־5%, עם h=0.09 ו־p<0.001. התוצאה מובהקת סטטיסטית אך גודל האפקט קטן ונמוך מסף SESOI=0.10. אין להסיק מכך שינוי בהתנהגות בפועל.',
    theme: 'field-result',
  },
  {
    chapter: 'ניתוחים נוספים',
    title: 'האם החיסון פעל אחרת בקבוצות שונות?',
    subtitle: 'נבדקו אינטראקציות עם מאפייני המשתתפים.',
    note: 'נבדקו בין היתר גיל, מגדר, השכלה, אידאולוגיה פוליטית, שימוש ברשתות, מיומנויות מספריות, חשיבה פתוחה, עמדות קונספירטיביות וחשיבה אנליטית. לא נמצאו דפוסים עקביים של אינטראקציות מובהקות. אין פירוש הדבר שההשפעה זהה אצל כל אדם.',
    theme: 'moderation',
  },
  {
    chapter: 'דיון',
    title: 'מה התרומה המדעית?',
    subtitle: 'שלוש נקודות מרכזיות — ומעבר אפשרי לקנה מידה רחב.',
    note: 'המחקר מלמד טכניקה כללית ולא מפריך טענה יחידה; משתמש בסרטונים קצרים שניתן להציג כמודעות; ומספק ראיות הן בניסויים מבוקרים והן בפלטפורמת מדיה אמיתית. במצגת המקור דווחה עלות ממוצעת של כ־$0.05 לצפייה של 30 שניות ומעלה.',
    theme: 'contribution',
  },
  {
    chapter: 'מגבלות',
    title: 'מה המחקר עדיין לא מוכיח?',
    subtitle: 'גבולות הראיות חשובים לא פחות מהתוצאות.',
    note: 'לא נבדקה עמידות לאורך זמן, הכללה מחוץ לארה״ב ולאנגלית, או הגנה צולבת בין טכניקות. פוסטים מותאמים לא היו זהים בכל היבט; בניסוי השדה כל משתמש ענה על פריט אחד; וביוטיוב לא נמדד שיתוף בפועל.',
    theme: 'limitations',
  },
  {
    chapter: 'הערכה ביקורתית',
    title: 'איזה מחקר המשך יחזק את המסקנות?',
    subtitle: 'הצעות לדיון — לא ממצאים שנבדקו במאמר.',
    note: 'שלושה כיווני המשך: למדוד את משך ההשפעה לאחר שבוע, חודש ויותר; לבדוק הכללה במדגמים ובשפות נוספות, כולל עברית וערבית; ולמדוד התנהגות בפועל, כמו שיתוף תוכן, ולא רק זיהוי או כוונה.',
    theme: 'future',
  },
  {
    chapter: 'סיכום',
    title: 'שלוש מסקנות לקחת הביתה',
    subtitle: 'תודה רבה. שאלות?',
    note: 'סיכום מאוזן: סרטון קצר יכול לחזק זיהוי של טכניקות; השפעה נצפתה במעבדה וגם בניסוי שדה; אך זיהוי טוב יותר אינו הוכחה לשינוי התנהגותי או לחסינות לאורך זמן.',
    theme: 'closing',
  },
  {
    chapter: 'מקורות',
    title: 'מקורות וחומרים פתוחים',
    subtitle: 'כל התרשימים באתר נבנו מחדש מתוך נתוני המצגת.',
    note: 'ייחוס המאמר: Roozenbeek, J., van der Linden, S., Goldberg, B., Rathje, S., & Lewandowsky, S. (2022). Psychological inoculation improves resilience against misinformation on social media. Science Advances, 8, eabo6254. התרשימים המוצגים כאן הם עיבוד מקומי של הערכים שבמצגת המקור; איורים מקוריים במאמר הם ברישיון CC BY 4.0.',
    theme: 'sources',
  },
]

function Icon({ name, size = 20 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  const paths = {
    previous: <><path d="m14.5 5-7 7 7 7" /><path d="M8 12h11" /></>,
    next: <><path d="m9.5 5 7 7-7 7" /><path d="M16 12H5" /></>,
    notes: <><path d="M5 4.5h14v12H9l-4 3v-15Z" /><path d="M8 9h8M8 12.5h5" /></>,
    expand: <><path d="M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    news: <><path d="M4 5.5h16v13H4z" /><path d="M7.5 9h9M7.5 12h6M7.5 15h8" /></>,
    shield: <><path d="M12 3 20 6v5c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6l8-3Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></>,
    video: <><rect x="3" y="5.5" width="13" height="13" rx="2" /><path d="m16 10 5-3v10l-5-3z" /><path d="m8 9 5 3-5 3z" /></>,
    post: <><path d="M5 3.5h11l3 3v14H5z" /><path d="M15.5 3.5v4H19M8 11h8M8 14.5h8M8 18h5" /></>,
    evaluate: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5m-13-10 2 2 4-4" /></>,
    target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
    confidence: <><path d="M12 3 19 6v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" /><path d="m9 12 2 2 4-4" /></>,
    credibility: <><path d="M5 3.5h11l3 3v14H5z" /><path d="M15.5 3.5v4H19M8 11h8M8 14.5h8M8 18h5" /><path d="m16 10 .6 1.2 1.4.2-1 .9.2 1.4-1.2-.7-1.2.7.2-1.4-1-.9 1.4-.2z" /></>,
    share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.7 10.6 6.6-4.2m-6.6 7.6 6.6 4.2" /></>,
    shuffle: <><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M4 4l5 5M15 15l6 6" /></>,
  }
  return <svg {...common}>{paths[name]}</svg>
}

function DebunkingCard() {
  return (
    <article className="story-card debunk-card">
      <div className="story-icon story-icon-red"><Icon name="news" size={31} /></div>
      <span className="story-eyebrow">המידע כבר הופץ</span>
      <h2>הפרכה בדיעבד</h2>
      <strong className="debunking-en" dir="ltr">Debunking</strong>
      <p>המידע המטעה כבר הופץ, ורק לאחר מכן מנסים לתקן אותו.</p>
    </article>
  )
}

function ContinuedInfluenceCard() {
  return (
    <article className="story-card influence-card">
      <div className="echo-symbol" aria-hidden="true"><span>!</span></div>
      <span className="story-eyebrow">מגבלה בהתמודדות לאחר חשיפה</span>
      <h2 dir="ltr">Continued Influence Effect</h2>
      <strong className="influence-hebrew">השפעה מתמשכת של מידע מטעה</strong>
      <p>גם לאחר תיקון המידע, השפעתו עלולה להימשך.</p>
    </article>
  )
}

function CompareStory({ stage, onAdvance }) {
  return (
    <div
      className={`compare-story story-stage-${stage}`}
      role="group"
      aria-label="סיפור אינטראקטיבי: הפרכה בדיעבד, מגבלה, ומניעה מראש"
      aria-live="polite"
      onClick={onAdvance}
    >
      <div className={`problem-layout ${stage === 1 ? 'problem-layout-single' : stage === 2 ? 'problem-layout-dual' : 'problem-layout-exit'}`} aria-hidden={stage === 3}>
        <DebunkingCard />
        {stage >= 2 && (
          <>
            <div className="story-connector">
              <svg viewBox="0 0 64 32" aria-hidden="true"><path d="M60 16H7m0 0 10-10M7 16l10 10" /></svg>
            </div>
            <ContinuedInfluenceCard />
          </>
        )}
      </div>
      {stage === 3 && (
        <article className="story-card prebunk-card">
          <div className="prebunk-shield"><Icon name="shield" size={68} /></div>
          <div className="prebunk-copy">
            <span className="story-eyebrow">הגישה המונעת</span>
            <h2>מניעה מראש</h2>
            <strong className="prebunking-en" dir="ltr">Prebunking</strong>
            <p>חיזוק היכולת לזהות טכניקות מניפולציה לפני החשיפה למידע מטעה.</p>
          </div>
        </article>
      )}
    </div>
  )
}

function SlideHeader({ slide }) {
  return (
    <header className="slide-heading">
      <div className="eyebrow"><span className="eyebrow-mark" />{slide.chapter}</div>
      <h1>{slide.title}</h1>
      {slide.subtitle && <p className="slide-subtitle">{slide.subtitle}</p>}
    </header>
  )
}

function Card({ children, className = '' }) {
  return <article className={`info-card ${className}`}>{children}</article>
}

function ResearchAimSlide() {
  return (
    <div className="research-aim-layout">
      <div className="research-flow" aria-label="סרטון חיסון פסיכולוגי, חשיפה לפוסטים והערכת תגובות">
        <article className="research-flow-step">
          <span className="research-flow-icon"><Icon name="video" size={25} /></span>
          <strong>סרטון חיסון פסיכולוגי</strong>
        </article>
        <span className="research-flow-arrow" aria-hidden="true"><Icon name="previous" size={22} /></span>
        <article className="research-flow-step">
          <span className="research-flow-icon"><Icon name="post" size={25} /></span>
          <strong>חשיפה לפוסטים</strong>
        </article>
        <span className="research-flow-arrow" aria-hidden="true"><Icon name="previous" size={22} /></span>
        <article className="research-flow-step">
          <span className="research-flow-icon"><Icon name="evaluate" size={25} /></span>
          <strong>הערכת תגובות</strong>
        </article>
      </div>
      <section className="research-outcomes" aria-label="מדדי התוצאה בניסויי המעבדה">
        <p className="research-outcomes-label">מדדי התוצאה בניסויי המעבדה</p>
        <div className="research-card-grid">
          {researchOutcomes.map((item, index) => (
            <article className="research-outcome-card" key={item.title}>
              <div className="research-card-top">
                <span>0{index + 1}</span>
                <b><Icon name={item.icon} size={24} /></b>
              </div>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

function Metric({ value, label, detail, accent = 'blue' }) {
  return (
    <div className={`metric metric-${accent}`}>
      <strong>{value}</strong>
      <span>{label}</span>
      {detail && <small>{detail}</small>}
    </div>
  )
}

function CoverArt() {
  return (
    <div className="cover-art" aria-hidden="true">
      <div className="orbit orbit-one" /><div className="orbit orbit-two" />
      <div className="shield-halo"><Icon name="shield" size={76} /></div>
      <span className="signal signal-one" /><span className="signal signal-two" /><span className="signal signal-three" />
    </div>
  )
}

function InoculationStep({ number, term, hebrew, description, outcome = false }) {
  return (
    <article className={`inoculation-step stage-${number} ${outcome ? 'outcome-step' : ''}`}>
      <div className={`process-number ${outcome ? 'number-blue' : ''}`}>{number}</div>
      <div className="inoculation-copy">
        <strong className="inoculation-term" dir="ltr">{term}</strong>
        <h2>{hebrew}</h2>
        <p>{description}</p>
        {outcome && <span className="outcome-label">התוצאה המיועדת</span>}
      </div>
    </article>
  )
}

function InoculationArrow({ order }) {
  const colors = order === 'first'
    ? ['#6DBBE9', '#34D5D0']
    : ['#34D5D0', '#65E6C0']

  return (
    <div className={`inoculation-arrow connector-${order}`} aria-hidden="true">
      <svg viewBox="0 0 64 32">
        <defs>
          <linearGradient id={`inoculation-gradient-${order}`} x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor={colors[0]} />
            <stop offset="100%" stopColor={colors[1]} />
          </linearGradient>
        </defs>
        <path stroke={`url(#inoculation-gradient-${order})`} d="M60 16H7m0 0 10-10M7 16l10 10" />
      </svg>
    </div>
  )
}

function InoculationFlow() {
  return (
    <div className="inoculation-layout">
      <div className="inoculation-flow">
        <InoculationStep
          number="01"
          term="Forewarning"
          hebrew="אזהרה מוקדמת"
          description="אזהרה מפני ניסיון שכנוע או מניפולציה צפוי."
        />
        <InoculationArrow order="first" />
        <InoculationStep
          number="02"
          term="Microdose + Refutation"
          hebrew="חשיפה מוחלשת והפרכה מקדימה"
          description="דוגמה מצומצמת לטכניקת המניפולציה בצירוף הסבר המפריך אותה."
        />
        <InoculationArrow order="second" />
        <InoculationStep
          number="03"
          term="Resilience"
          hebrew="חוסן פסיכולוגי"
          description="זיהוי טוב יותר של ניסיונות שכנוע דומים בהמשך."
          outcome
        />
      </div>
      <p className="inoculation-summary">
        החיסון הפסיכולוגי מבוסס על <span>שני רכיבים מרכזיים</span>: אזהרה מוקדמת וחשיפה מוחלשת הכוללת הפרכה מקדימה. מטרתם לפתח עמידות בפני ניסיונות הטעיה עתידיים.
      </p>
    </div>
  )
}

function TechniqueGrid() {
  return (
    <div className="technique-grid">
      {techniques.map((item, index) => (
        <Card className={`tech-card tone-${item.color}`} key={item.en}>
          <div className="tech-top"><span className="tech-symbol">{item.icon}</span><span className="tech-count">0{index + 1}</span></div>
          <h2>{item.he}</h2><span className="tech-en" dir="ltr">{item.en}</span><p>{item.detail}</p>
        </Card>
      ))}
    </div>
  )
}

function VideoSlide() {
  const steps = [
    { title: 'אזהרה מוקדמת', text: 'הודעה על ניסיון הטעיה צפוי', icon: 'news' },
    { title: 'הפרכה מקדימה', text: 'הסבר על טכניקת המניפולציה', icon: 'shield' },
    { title: 'דוגמה מוחלשת', text: 'המחשה בדיונית והומוריסטית', icon: 'video' },
  ]

  return (
    <div className="video-layout">
      <div className="video-screen">
        <video
          className="video-frame"
          src="/videos/inoculation.mp4"
          autoPlay
          muted
          loop
          playsInline
          controls={false}
          disablePictureInPicture
          preload="auto"
        />
      </div>
      <div className="video-sequence">
        {steps.map((step, index) => (
          <article className="video-step-card" key={step.title}>
            <div className="video-step-marker">
              <span className="video-step-number">0{index + 1}</span>
              <span className="video-step-icon"><Icon name={step.icon} size={23} /></span>
            </div>
            <div className="video-step-copy">
              <h2>{step.title}</h2>
              <p>{step.text}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

function ExperimentDesign() {
  const groups = [
    { type: 'treatment', icon: 'shield', title: 'קבוצת החיסון', description: 'צפייה בסרטון חיסון פסיכולוגי, באורך של כדקה וחצי.' },
    { type: 'control', icon: 'news', title: 'קבוצת הביקורת', description: 'צפייה בסרטון ניטרלי באורך דומה.' },
  ]

  return (
    <div className="experiment-layout">
      <section className="experiment-flow" aria-label="תרשים מערך המחקר">
        <article className="experiment-card experiment-node assignment-card">
          <div className="experiment-card-top">
            <span>שלב 1</span>
            <b><Icon name="shuffle" size={27} /></b>
          </div>
          <h2>הקצאה אקראית</h2>
          <p>המשתתפים הוקצו באקראי לשתי קבוצות.</p>
        </article>
        <span className="branch-line" aria-hidden="true" />
        <div className="experiment-branches">
          {groups.map((group) => (
            <article className={`experiment-card experiment-group-card ${group.type}`} key={group.type}>
              <div className="experiment-card-top">
                <span className="experiment-group-icon"><Icon name={group.icon} size={27} /></span>
              </div>
              <h2>{group.title}</h2>
              <p>{group.description}</p>
            </article>
          ))}
        </div>
        <span className="join-line" aria-hidden="true" />
        <article className="experiment-card experiment-node posttest-card">
          <div className="experiment-card-top">
            <span>שלב 2</span>
            <b><Icon name="evaluate" size={27} /></b>
          </div>
          <h2>פוסטים מדומים + שאלון</h2>
          <p>הערכת עשרה פוסטים ברשתות חברתיות.</p>
        </article>
      </section>
      <aside className="experiment-card experiment-side">
        <span className="side-label">מערך הניסוי</span>
        <strong dir="rtl">צפייה ← הערכה ← מדידה</strong>
        <p>הבדל בין הקבוצות לאחר ההתערבות</p>
        <div className="side-glow" aria-hidden="true" />
      </aside>
    </div>
  )
}

function ResultsChart() {
  const metrics = [
    { label: 'זיהוי טכניקה', key: 0, color: 'result-recognition' },
    { label: 'ביטחון', key: 1, color: 'result-confidence' },
    { label: 'אמינות', key: 2, color: 'result-trustworthiness' },
    { label: 'כוונת שיתוף', key: 3, color: 'result-sharing' },
  ]
  return (
    <div className="results-chart">
      <div className="chart-legend">
        {metrics.map((metric) => <span key={metric.key}><i className={`legend-dot ${metric.color}`} />{metric.label}</span>)}
        <span className="significance-key" dir="rtl">✓ p &lt; 0.05 · × לא מובהק</span>
      </div>
      <div className="bar-rows">
        {outcomeRows.map((row) => (
          <div className="bar-row" key={row.name}>
            <strong>{row.name}</strong>
            <div className="bar-group">
              {metrics.map((metric) => (
                <div
                  className={`bar-track ${metric.color}`}
                  key={metric.key}
                  role="img"
                  tabIndex={0}
                  title={`${row.name} · ${metric.label} · Cohen's d = ${row.values[metric.key].toFixed(2)} · ${row.sig[metric.key] ? 'מובהק סטטיסטית (p < 0.05)' : 'לא מובהק'}`}
                  data-tooltip={`${row.name} · ${metric.label} · Cohen's d = ${row.values[metric.key].toFixed(2)} · ${row.sig[metric.key] ? 'מובהק סטטיסטית (p < 0.05)' : 'לא מובהק'}`}
                  aria-label={`${row.name}, ${metric.label}, Cohen's d ${row.values[metric.key].toFixed(2)}, ${row.sig[metric.key] ? 'מובהק סטטיסטית' : 'לא מובהק'}`}
                >
                  <span className={`bar-fill ${metric.color}`} style={{ width: `${(row.values[metric.key] / 0.7) * 100}%` }} />
                  <small dir="ltr">{row.sig[metric.key] ? '✓' : '×'} {row.values[metric.key].toFixed(2)}</small>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="chart-axis"><span>0</span><span>0.2</span><span>0.4</span><span>0.6</span><span>גודל אפקט (d)</span></div>
    </div>
  )
}

function ResultsTable() {
  const columns = ['זיהוי', 'ביטחון', 'אמינות', 'שיתוף']
  return (
    <div className="matrix-layout">
      <div className="table-wrap">
        <table className="results-table" aria-label="ערכי Cohen's d ומובהקות סטטיסטית בטבלה 1">
          <thead>
            <tr><th scope="col">טכניקה</th>{columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr>
          </thead>
          <tbody>
            {outcomeRows.map((row) => (
              <tr key={row.name}>
                <th scope="row">{row.name}</th>
                {row.values.map((value, index) => (
                  <td
                    key={`${row.name}-${index}`}
                    className={row.sig[index] ? 'is-significant' : 'is-nonsignificant'}
                    dir="ltr"
                    aria-label={`${value.toFixed(2)}, ${row.sig[index] ? 'מובהק סטטיסטית' : 'לא מובהק סטטיסטית'}`}
                  >
                    <b>{value.toFixed(2)}</b>
                    <span aria-hidden="true">{row.sig[index] ? '✓' : '×'}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="table-foot">
          <div className="table-legend">
            <span><b className="checkmark">✓</b> מובהק (p &lt; 0.05)</span>
            <span><b className="crossmark">×</b> לא מובהק</span>
          </div>
          <small>אי־מובהקות אינה הוכחה להיעדר השפעה.</small>
        </div>
      </div>
      <p className="table-conclusion"><strong>16 מתוך 20</strong> בדיקות הראו תוצאות מובהקות סטטיסטית.</p>
    </div>
  )
}

function HypothesisCards() {
  const renderCard = (item, index) => (
    <Card className={`hypothesis-card hypothesis-card-${index + 1}`} key={item.id}>
      <div className="hypothesis-top"><strong>{item.id}</strong><span>{item.icon}</span></div>
      <p>{item.text}</p>
      <small>{item.studies}</small>
    </Card>
  )

  return (
    <div className="hypothesis-layout">
      <div className="hypothesis-grid hypothesis-grid-primary">
        {hypotheses.slice(0, 3).map((item, index) => renderCard(item, index))}
      </div>
      <div className="hypothesis-grid hypothesis-grid-secondary">
        {hypotheses.slice(3).map((item, index) => renderCard(item, index + 3))}
      </div>
    </div>
  )
}

function SlideBody({ theme, compareStage, onCompareAdvance }) {
  switch (theme) {
    case 'cover':
      return <div className="cover-layout"><div className="cover-copy"><h1 className="cover-title">חיסון פסיכולוגי</h1><p className="cover-hebrew-subtitle">נגד מידע מטעה ברשתות חברתיות</p><div className="cover-english" dir="ltr">Psychological Inoculation Improves Resilience Against Misinformation on Social Media</div><div className="cover-authors">חנאן חיג׳אזי וביאן יחיא</div></div><CoverArt /></div>
    case 'compare':
      return <CompareStory stage={compareStage} onAdvance={onCompareAdvance} />
    case 'barriers':
      return <div className="barrier-grid">{[{n:'01',title:'לא נחשפו לתיקון',body:'לא כל מי שראה מידע מטעה ייחשף גם לתיקון',icon:'◌'}, {n:'02',title:'אמון בתיקון',body:'קשה לשכנע אנשים להאמין לבדיקות עובדות',icon:'◇'}, {n:'03',title:'השפעה מתמשכת',body:'גם מידע שהופרך עשוי להמשיך להשפיע',icon:'⌁'}, {n:'04',title:'התרחבות',body:'קשה לתת מענה פרטני לכל טענה ולכל משתמש',icon:'↗'}].map((item)=><Card className="barrier-card" key={item.n}><div className="barrier-top"><span>{item.n}</span><b>{item.icon}</b></div><h2>{item.title}</h2><p>{item.body}</p></Card>)}</div>
    case 'flow':
      return <InoculationFlow />
    case 'aim':
      return <ResearchAimSlide />
    case 'techniques':
      return <TechniqueGrid />
    case 'video':
      return <VideoSlide />
    case 'timeline':
      return (
        <div className="study-cards">
          {[
            { number: '5,416', title: 'ניסויים 1–5', description: 'משתתפים בחמשת הניסויים הראשונים' },
            { number: '1,068', title: 'ניסוי 6', description: 'משתתפים בניסוי השחזור' },
            { number: '22,632', title: 'ניסוי 7', description: 'תשובות למבחן ביוטיוב' },
            { number: '29,096', title: 'סך המדגם המצטבר', description: 'בכל שבעת המחקרים' },
          ].map((item) => (
            <Card className="study-card" key={item.title}>
              <strong dir="ltr">{item.number}</strong>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </Card>
          ))}
        </div>
      )
    case 'experiment':
      return <ExperimentDesign />
    case 'stimuli':
      return (
        <div className="stimuli-layout">
          <div className="stimuli-numbers" aria-label="נתוני הגירויים">
            <Metric value="20" label="גירויים הוכנו" detail="לכל מחקר" accent="blue" />
            <Metric value="10" label="פוסטים הוצגו" detail="לכל משתתף" accent="blue" />
          </div>
          <div className="stimuli-display">
            <div className="post-pair" role="group" aria-label="דוגמאות מקוריות מפוסט מניפולטיבי ופוסט ניטרלי">
              <figure className="stimuli-post manipulative-post">
                <figcaption>פוסט מניפולטיבי</figcaption>
                <img
                  src="/images/figure5-manipulative-study1.png"
                  alt="צילום מסך מקורי של פוסט מניפולטיבי, Figure 5 מאת Roozenbeek et al. (2022)"
                />
              </figure>
              <figure className="stimuli-post neutral-post">
                <figcaption>פוסט ניטרלי</figcaption>
                <img
                  src="/images/figure5-neutral-counterpart.png"
                  alt="צילום מסך מקורי של פוסט ניטרלי, Figure 5 מאת Roozenbeek et al. (2022)"
                />
              </figure>
            </div>
            <div className="stimuli-source">
              <cite dir="ltr">Roozenbeek et al. (2022), Figure 5, Studies 1 and 6.</cite>
              <span>המשתתפים קיבלו בחירה אקראית של פוסטים; שתי הגרסאות לא הוצגו יחד.</span>
            </div>
          </div>
        </div>
      )
    case 'measures':
      return (
        <div className="measure-layout">
          <div className="measure-grid">
            {[
              { n: '01', icon: '⌕', title: 'זיהוי מניפולציה', q: 'האם הפוסט כולל את הטכניקה?', color: 'red' },
              { n: '02', icon: '◌', title: 'ביטחון בהערכה', q: 'עד כמה אני בטוח/ה בשיפוט?', color: 'blue' },
              { n: '03', icon: '◇', title: 'אמינות נתפסת', q: 'באיזו מידה הפוסט אמין?', color: 'cyan' },
              { n: '04', icon: '↗', title: 'כוונת שיתוף', q: 'האם הייתי משתף/ת את הפוסט?', color: 'violet' },
            ].map((item) => (
              <Card className={`measure-card measure-${item.color}`} key={item.n}>
                <div className="measure-card-top"><span>{item.n}</span><b>{item.icon}</b></div>
                <h2>{item.title}</h2>
                <p>{item.q}</p>
              </Card>
            ))}
          </div>
          <div className="discernment">
            <span dir="ltr">Discernment:</span>
            <p>היכולת להבחין בין פוסטים מניפולטיביים לפוסטים ניטרליים.</p>
          </div>
        </div>
      )
    case 'hypotheses':
      return <HypothesisCards />
    case 'results':
      return <ResultsChart />
    case 'matrix':
      return <ResultsTable />
    case 'example':
      return <div className="example-layout"><Card className="example-quote"><div className="example-tag">דוגמה מפריט במחקר 7</div><blockquote>״או שנשפר את מערכת החינוך,<br />או שנטפל בפשיעה ברחובות״</blockquote><p>אפשר לפעול בשני התחומים — ולכן זו דיכוטומיה כוזבת.</p><div className="example-tech">FALSE DICHOTOMY</div></Card><div className="example-stat"><span className="stat-orbit" /><span className="stat-label">גודל האפקט על זיהוי<br />במחקר 3</span><strong>d = 0.68</strong><div className="stat-desc">הגבוה ביותר מבין ערכי הזיהוי בטבלת מחקרים 1–5</div></div></div>
    case 'replication':
      return <div className="replication-layout"><div className="replication-banner"><div className="replication-symbol">↻</div><div><span>Study 6</span><strong>שחזור לאחר כשנה</strong><small>1,068 משתתפים חדשים</small></div></div><div className="replication-metrics"><Metric value="0.67" label="זיהוי טכניקה" accent="blue" /><Metric value="0.44" label="הבחנת אמינות" accent="cyan" /><Metric value="0.34" label="הבחנת שיתוף" accent="violet" /></div><div className="order-note"><span>p &gt; 0.351</span><p>לא נמצאה אינטראקציה מובהקת בין סדר השאלות לבין אפקט החיסון.</p></div></div>
    case 'youtube':
      return <div className="youtube-layout"><div className="youtube-funnel"><div className="youtube-title"><span className="youtube-play">▶</span><b>YouTube</b><span>ניסוי שדה</span></div><div className="funnel-stage stage-wide"><b>~5.4 מיליון</b><span>נחשפו להצגת המודעה</span></div><div className="funnel-stage stage-mid"><b>967,347</b><span>צפו לפחות 30 שניות</span></div><div className="funnel-stage stage-narrow"><b>22,632</b><span>השיבו לשאלת המבחן</span></div></div><div className="youtube-side"><div className="group-split"><Card><span>קבוצת חיסון</span><strong>11,432</strong></Card><Card><span>קבוצת ביקורת</span><strong>11,200</strong></Card></div><div className="youtube-note"><span>24 שעות</span><p>כל משתתף השיב על פריט אחד בלבד בתוך 24 שעות מהחשיפה.</p></div><div className="ad-mark"><span>▶</span> שני סרטוני חיסון הוצגו כמודעות</div></div></div>
    case 'field-result':
      return <div className="field-layout"><div className="field-highlight"><span className="field-approx">~</span><strong>5%</strong><span>שיפור ממוצע בזיהוי</span></div><div className="field-detail"><div className="field-stats"><Metric value="h = 0.09" label="גודל האפקט" accent="blue" /><Metric value="p < 0.001" label="מובהקות סטטיסטית" accent="cyan" /></div><Card className="sesoi-card"><div className="sesoi-head"><span>גודל אפקט</span><span>סף SESOI = 0.10</span></div><div className="sesoi-track"><i /><b /></div><div className="sesoi-labels"><span>0</span><span>h = 0.09</span><span>0.10</span></div><p>מובהק סטטיסטית — אך מתחת לסף SESOI.</p></Card></div></div>
    case 'moderation':
      return <div className="moderation-layout"><div className="moderation-orbit"><div className="orbit-center"><Icon name="shield" size={36} /><span>התערבות</span></div>{[{label:'גיל',x:'50%',y:'2%'},{label:'מגדר',x:'84%',y:'20%'},{label:'השכלה',x:'92%',y:'64%'},{label:'אידאולוגיה',x:'51%',y:'88%'},{label:'חשיבה',x:'9%',y:'65%'},{label:'שימוש ברשתות',x:'13%',y:'20%'}].map((item)=><span className="orbit-label" style={{left:item.x,top:item.y}} key={item.label}>{item.label}</span>)}</div><div className="moderation-findings"><span className="eyebrow-mini">MODERATION ANALYSES</span><h2>לא נמצא דפוס עקבי של אינטראקציות מובהקות</h2><p>נבדקו מאפייני רקע, עמדות ומיומנויות.</p><div className="moderation-caveat">אין פירוש הדבר שההשפעה זהה אצל כל אדם — רק שלא אותר דפוס מובהק עקבי במדדים שנבדקו.</div></div></div>
    case 'contribution':
      return <div className="contribution-layout"><div className="contribution-cards">{[{n:'01',title:'כללי ולא נקודתי',text:'לימוד שיטת המניפולציה במקום הכחשת טענה אחת',icon:'⌁'},{n:'02',title:'קצר וניתן להרחבה',text:'סרטונים קצרים שניתן לשלב כמודעות ברשת',icon:'▶'},{n:'03',title:'עדות גם בשטח',text:'תוצאות בניסוי מבוקר וגם בפלטפורמה אמיתית',icon:'◎'}].map((item)=><Card className="contribution-card" key={item.n}><span className="contrib-number">{item.n}</span><span className="contrib-icon">{item.icon}</span><h2>{item.title}</h2><p>{item.text}</p></Card>)}</div><div className="cost-ribbon"><span>עלות ממוצעת לצפייה של 30 שניות ומעלה</span><strong>~$0.05</strong><small>כפי שדווח במצגת המקור</small></div></div>
    case 'limitations':
      return <div className="limitations-grid">{[{n:'01',title:'משך השפעה',text:'לא נבדקה עמידות לאורך זמן',icon:'◷'},{n:'02',title:'הכללה',text:'המדגמים והסרטונים הותאמו לארה״ב ולאנגלית',icon:'◎'},{n:'03',title:'הגנה צולבת',text:'לא נבדק מעבר של ההגנה בין טכניקות',icon:'⇄'},{n:'04',title:'חומרי ניסוי',text:'הפוסטים המותאמים לא היו זהים בכל היבט',icon:'▤'},{n:'05',title:'פריט שדה בודד',text:'כל משתמש ענה על שאלת יוטיוב אחת',icon:'◌'},{n:'06',title:'התנהגות בפועל',text:'ביוטיוב לא נמדד שיתוף אמיתי',icon:'↗'}].map((item)=><Card className="limit-card" key={item.n}><span className="limit-icon">{item.icon}</span><div><span className="limit-number">{item.n}</span><h2>{item.title}</h2><p>{item.text}</p></div></Card>)}</div>
    case 'future':
      return <div className="future-grid">{[{n:'01',title:'מעקב לאורך זמן',text:'למדוד אפקט לאחר שבוע, חודש ויותר',tag:'PERSISTENCE',icon:'◷'},{n:'02',title:'מדגם רב־תרבותי',text:'לבדוק העברה לעברית, לערבית ולתרבויות אחרות',tag:'GENERALIZATION',icon:'◎'},{n:'03',title:'מדדי התנהגות',text:'למדוד שיתוף תוכן אמיתי ולא רק כוונה או זיהוי',tag:'BEHAVIOR',icon:'↗'}].map((item)=><Card className="future-card" key={item.n}><span className="future-icon">{item.icon}</span><span className="future-number">{item.n}</span><small>{item.tag}</small><h2>{item.title}</h2><p>{item.text}</p><div className="future-line" /></Card>)}</div>
    case 'closing':
      return <div className="closing-layout"><div className="closing-shield"><Icon name="shield" size={56} /></div><div className="takeaway-list"><div><span>01</span><p>סרטון קצר יכול לחזק את היכולת לזהות טכניקות מניפולציה.</p></div><div><span>02</span><p>השפעה נצפתה בניסויים מבוקרים וגם בניסוי שדה ביוטיוב.</p></div><div><span>03</span><p>זיהוי טוב יותר אינו הוכחה לשינוי התנהגותי או לחסינות לאורך זמן.</p></div></div><div className="closing-thanks">תודה רבה <span>·</span> שאלות?</div></div>
    case 'sources':
      return <div className="sources-layout"><Card className="citation-card"><span className="source-type">המאמר</span><p>Roozenbeek, J., van der Linden, S., Goldberg, B., Rathje, S., &amp; Lewandowsky, S. (2022).</p><strong dir="ltr">Psychological inoculation improves resilience against misinformation on social media.</strong><p><i>Science Advances, 8</i>, eabo6254.</p><a href="https://doi.org/10.1126/sciadv.abo6254" target="_blank" rel="noreferrer" dir="ltr">doi:10.1126/sciadv.abo6254 ↗</a></Card><div className="source-links"><Card><span className="source-type">סרטוני החיסון</span><a href="https://inoculation.science/inoculation-videos/" target="_blank" rel="noreferrer" dir="ltr">inoculation.science/inoculation-videos ↗</a></Card><Card><span className="source-type">חומרי המחקר</span><a href="https://osf.io/3769y/" target="_blank" rel="noreferrer" dir="ltr">osf.io/3769y ↗</a></Card><div className="license-note"><span>CC BY 4.0</span><p>תרשימי האתר נבנו מחדש מתוך נתוני המצגת. איורים מקוריים מהמאמר מיועדים לשימוש עם ייחוס.</p></div></div></div>
    default:
      return null
  }
}

function App() {
  const [current, setCurrent] = useState(0)
  const [compareStage, setCompareStage] = useState(1)
  const [notesOpen, setNotesOpen] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [fullscreenError, setFullscreenError] = useState('')
  const [touchStart, setTouchStart] = useState(null)
  const slide = slides[current]

  const goTo = useCallback((next) => {
    setCurrent(Math.min(slides.length - 1, Math.max(0, next)))
  }, [])

  const advance = useCallback(() => {
    if (slides[current].theme === 'compare' && compareStage < 3) {
      setCompareStage((stage) => Math.min(3, stage + 1))
      return
    }
    goTo(current + 1)
  }, [compareStage, current, goTo])

  const goBack = useCallback(() => {
    if (slides[current].theme === 'compare' && compareStage > 1) {
      setCompareStage((stage) => Math.max(1, stage - 1))
      return
    }
    goTo(current - 1)
  }, [compareStage, current, goTo])

  const toggleFullscreen = useCallback(async () => {
    setFullscreenError('')
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch (error) {
      setFullscreenError(error instanceof Error ? error.message : 'לא ניתן לעבור למסך מלא בדפדפן זה.')
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return
      if (event.key === 'ArrowRight' || event.key === ' ') {
        event.preventDefault()
        advance()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goBack()
      } else if (event.key.toLowerCase() === 'n') {
        setNotesOpen((open) => !open)
      } else if (event.key.toLowerCase() === 'f') {
        toggleFullscreen()
      } else if (event.key === 'Escape') {
        setNotesOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [advance, goBack, toggleFullscreen])

  useEffect(() => {
    const syncFullscreen = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', syncFullscreen)
    return () => document.removeEventListener('fullscreenchange', syncFullscreen)
  }, [])

  const handleTouchStart = (event) => setTouchStart(event.changedTouches[0].clientX)
  const handleTouchEnd = (event) => {
    if (touchStart === null) return
    const distance = event.changedTouches[0].clientX - touchStart
    if (Math.abs(distance) > 60) {
      if (distance < 0) advance()
      else goBack()
    }
    setTouchStart(null)
  }

  return (
    <main className={`presentation ${isFullscreen ? 'is-fullscreen' : ''}`}>
      <div className="ambient ambient-left" /><div className="ambient ambient-right" />
      <section className={`slide-stage theme-${slide.theme}`} aria-label={`שקופית ${current + 1} מתוך ${slides.length}`} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <div className="stage-grain" />
        <div className="stage-grid" />
        <div className="stage-glow" />
        <div className="stage-corner corner-top" /><div className="stage-corner corner-bottom" />
        <div className="slide-inner" key={current}>
          {slide.theme !== 'cover' && <SlideHeader slide={slide} />}
          <div className={`slide-body body-${slide.theme}`}><SlideBody theme={slide.theme} compareStage={compareStage} onCompareAdvance={advance} /></div>
        </div>
        {notesOpen && <aside className="speaker-notes" dir="rtl"><div className="notes-heading"><div><span className="notes-pip" />הערות למציגות</div><button type="button" aria-label="סגירת הערות" onClick={() => setNotesOpen(false)}><Icon name="close" size={18} /></button></div><p>{slide.note}</p></aside>}
      </section>
      {fullscreenError && <div className="fullscreen-error" role="alert">{fullscreenError}<button type="button" onClick={() => setFullscreenError('')} aria-label="סגירה"><Icon name="close" size={15} /></button></div>}
    </main>
  )
}

export default App
