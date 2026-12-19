# -*- coding: utf-8 -*-
import html, re

_LAT = re.compile(r"(?:\d+%?\s)?[A-Za-z][A-Za-z0-9'./&+\-]*(?:\s(?:[A-Za-z0-9][A-Za-z0-9'./&+\-%]*|\u2190|\u2192))*")
def e(s):
    t = html.escape(s, quote=False)
    return _LAT.sub(lambda m: '<bdi dir="ltr">' + m.group(0) + '</bdi>', t)

SLIDES = [
 dict(n=1, title="שער: From Idea to App", time="1:00", acc="#2563EB",
  screen="כותרת, איור של נורה ← אנשים ← אפליקציה חיה, ושלוש כפתורי \"פיל\": People & Org Tree, Real Feature Walkthrough, How We Work.",
  clicks=["אין מה ללחוץ. מתחילים טיימר (כפתור ▶ בתחתית, ליד 15:00) ברגע שאתה פותח את הפה.",
          "אפשר ללחוץ על אחד הפילים כדי לקפוץ ישר לחלק (2, 4 או 6) – שימושי אם שואלים על משהו מאוחר יותר.",
          "קדימה: חץ ימינה או רווח."],
  script=[
   "שלום לכולם. בחמש-עשרה הדקות הקרובות אני רוצה להראות לכם משהו שלא מלמדים בקורסים: איך רעיון הופך לאפליקציה שיושבת לכם בטלפון, ובעיקר – דרך אילו אנשים הוא עובר.",
   "כשמתחילים לעבוד אנחנו חושבים שהתפקיד שלנו הוא לכתוב קוד. בפועל, הקוד הוא כמעט השלב האחרון בשרשרת. לפניו יש הרבה אנשים שהחליטו מה לבנות, למה, מתי ואיך הכול מתחבר.",
   "יש לנו שלושה חלקים: קודם נכיר את האנשים ואת עץ הארגון. אחר כך נעבור על פיצ'ר אחד אמיתי מהרגע שמישהו אמר \"יש בעיה\" ועד שהוא אצל משתמשים. ובסוף – איך אנחנו עובדים יחד, ולמי פונים כשתקועים.",
  ],
  study=[
   ("המסר המרכזי של כל ההרצאה","קוד הוא רק חלק מהמסע. ג'וניורים שמבינים את המסע מתקדמים מהר יותר. כל השקפים בנויים סביב זה."),
   ("טיפ","מומלץ להוסיף סיפור אישי קצר (30 שניות) על פעם שלא הבנת למה מבקשים ממך משהו. זה מחבר את הקהל. אין לי כזה – תכתוב אותו בעצמך."),
  ],
  qa=[]),
 dict(n=2, title="עץ התפקידים: מי הוא מי", time="2:30", acc="#2563EB",
  screen="למעלה Business. מתחתיו שלושה שותפים (PM, Project Manager, System Architect). מתחתיהם Engineering Tree: Group Lead ← Team Lead ← הסקוואד (Developers, UX/UI, QA, DevOps). בצד ימין פאנל שמשתנה לפי התפקיד שנלחץ.",
  clicks=["לחץ על התפקידים לפי הסדר: Business ← PM ← Project Manager ← Architect ← Group Lead ← Team Lead.",
          "בסקוואד לא חייבים ללחוץ על כולם. לחץ על Developers (כי זה הם) ואולי על QA או DevOps אם נשאר זמן.",
          "בכל לחיצה הפאנל בצד מראה: In plain English (משפט אחד), Main responsibility, What they hand off. תקרא את המשפט הראשון בקול וסיים ב\"מה הם מעבירים הלאה\"."],
  script=[
   "זה עץ הארגון, ואני רוצה שתזכרו מילה אחת לכל תפקיד. למעלה – העסק, ה-Business. הם עונים על השאלה \"למה\": למה החברה צריכה את זה עכשיו. משם יוצאת מטרה, למשל \"להוריד שיחות תמיכה ב-40 אחוז\".",
   "מתחת יש שלושה שותפים שעובדים לרוחב. ה-PM, ה-Product Manager, עונה על \"מה\": מה המשתמש צריך ומה נבנה. ה-Project Manager עונה על \"מתי\": הוא מוודא שכמה צוותים מתואמים לאותו תאריך. והארכיטקט עונה על \"איך, בגדול\": איך החלקים הטכניים מתחברים.",
   "משם עוברים לעץ ההנדסה. Group Lead הוא מנהל של כמה צוותים – הוא מחליט כמה אנשים הולכים לאיזה פרויקט. ה-Team Lead הוא האדם הכי קרוב אליכם: הוא לוקח את התכנון הגדול וחותך אותו למשימות קטנות ב-Jira, ועושה Code Review.",
   "ולבסוף הסקוואד – מפתחים, מעצבי UX/UI, QA ו-DevOps. זה המקום שבו אתם נמצאים. שימו לב שכל תפקיד מקבל משהו מלמעלה ומעביר משהו הלאה. על זה בנוי הסיפור של שאר ההרצאה.",
  ],
  study=[
   ("PM מול Project Manager","PM (Product Manager) אחראי על המוצר: מי המשתמש, מה הבעיה, מה נבנה ולמה, ומה נחשב הצלחה. Project Manager (PgM) אחראי על הביצוע: לוחות זמנים, תלויות בין צוותים, סיכונים. בקיצור: PM = מה, PgM = מתי."),
   ("System Architect","מתכנן את המערכת בגדול: אילו שירותים קיימים, איך הם מדברים ביניהם, איפה נשמר המידע, איך מבטיחים אבטחה וביצועים. התוצר שלו נקרא HLD (High-Level Design)."),
   ("Group Lead מול Team Lead","Group Lead אחראי על כמה צוותים ועל הקצאת אנשים ו-capacity. Team Lead אחראי על צוות אחד: פירוק עבודה למשימות, Code Review, פתרון חסימות. בחברות שונות הכותרות שונות (Engineering Manager, Tech Lead, Director). תגיד שהשמות משתנים אבל התפקידים נשארים."),
   ("הסקוואד","צוות קטן שבונה פיצ'ר מקצה לקצה: Developers כותבים קוד ובדיקות, UX/UI מעצבים, QA בודקים ומנסים לשבור, DevOps/SRE דואגים לפריסה, ניטור ויציבות."),
   ("חברה קטנה","בסטארטאפ קטן אדם אחד יכול להחזיק כמה תפקידים (למשל PM ו-PgM). אל תציג את העץ כחוק טבע, אלא כמודל לחשיבה."),
  ],
  qa=[("מה ההבדל בין PM ל-Project Manager?","PM מחליט מה לבנות ולמה. Project Manager דואג שזה יסתיים בזמן ושהצוותים מסונכרנים."),
      ("ה-Team Lead כותב קוד?","תלוי בחברה. לפעמים כן, בחלק מהזמן, ולפעמים הוא בעיקר מנהל. תמיד יש לו אחריות טכנית על הצוות."),
      ("עם מי אני מדבר ביום-יום?","עם ה-Team Lead ועם חברי הסקוואד. את שאר התפקידים תפגשו בישיבות תכנון ובשאלות על דרישות.")]),
 dict(n=3, title="איך רעיונות \"מטפטפים\" למטה", time="2:00", acc="#F59E0B",
  screen="חמישה כרטיסי שלבים משמאל לימין: Business Goal ← Product PRD ← System HLD ← Team LLD & Jira ← Live Feature. מתחתיהם פס שמצטמצם (\"Big & fuzzy\" ← \"Small & precise\") ופאנל הסבר.",
  clicks=["לחץ על כל שלב בסדר, 1 עד 5. בכל לחיצה הפאנל התחתון מראה את ה\"תוצר\" (בציטוט) ו-Why this step exists.",
          "הנקודה שמסתובבת בפס מראה איפה אנחנו על הציר מעורפל ← מדויק.",
          "אחרי שלב 5 תסכם בפס: \"מרעיון גדול ומעורפל לדבר קטן ומדויק\"."],
  script=[
   "כל פיצ'ר עובר חמש תרגומים. נתחיל משלב אחד: Business Goal – \"להוריד שיחות תמיכה ב-40 אחוז\". זה ברור ככיוון, אבל אי אפשר לקודד אותו.",
   "שלב שני: ה-PM כותב PRD, מסמך דרישות מוצר. הוא מתרגם את היעד למשהו שמשתמש עושה על המסך: \"מסך הקפאת כרטיס בלחיצה אחת\".",
   "שלב שלוש: הארכיטקט כותב HLD. הוא מחליט איך המערכות מתחברות – למשל API Gateway ואירוע ב-Kafka. עוד לפני שורת קוד אחת.",
   "שלב ארבע: ה-Team Lead כותב LLD ופותח כרטיסים ב-Jira – למשל חמש משימות לספרינט, כולל מקרי קצה. כך כל מפתח יודע בדיוק מה לבנות.",
   "ושלב חמש: הפיצ'ר חי. הוא נבדק, יושב מאחורי דגל (Feature Flag), ומנוטר. כל שלב הופך משהו מעורפל לקצת יותר מדויק, ואם מדלגים על שלב משלמים על זה אחר כך בתיקונים.",
  ],
  study=[
   ("PRD","Product Requirements Document. מסמך שה-PM כותב: הבעיה, המשתמשים, User Stories, מה בתוך ה-scope ומה מחוצה לו, וקריטריונים להצלחה."),
   ("HLD (High-Level Design)","תכנון ברמת מערכת: אילו רכיבים, איך הם מתקשרים, איפה זורם המידע. בדרך כלל דיאגרמת קופסאות וחצים ומסמך קצר."),
   ("LLD (Low-Level Design)","תכנון ברמת הקוד והצוות: אילו מחלקות/endpoints, מבני נתונים, טיפול בשגיאות. כאן נולדים כרטיסי ה-Jira. בחלק מהחברות ה-Team Lead כותב אותו, ובחלקן המפתחים עצמם."),
   ("API Gateway","נקודת כניסה אחת לכל הבקשות מהאפליקציה לשירותי ה-Backend. מטפלת באימות, ניתוב ו-rate limiting."),
   ("Kafka ו-Event","Kafka היא פלטפורמת הזרמת אירועים. שירות אחד מפרסם אירוע (\"CardFrozen\") ושירותים אחרים (התראות, הונאות, דוחות) מאזינים ופועלים, בלי שהשירות הראשון צריך להכיר אותם."),
   ("מקרי קצה (edge cases)","מצבים לא רגילים: לחיצה כפולה, אין אינטרנט, כרטיס שכבר מוקפא, משתמש בלי הרשאה. מי שחושב עליהם מראש חוסך באגים."),
  ],
  qa=[("למה לא פשוט להתחיל לקודד?","כי תיקון טעות בשלב מאוחר עולה הרבה יותר מתיקון בשלב התכנון. תכנון קצר חוסך שבועות של עבודה שנזרקת."),
      ("מי מחליט אם התכנון טוב?","זו עבודה משותפת: ה-PM על ה-\"מה\", הארכיטקט והצוות על ה-\"איך\", וסקירות (review) לפני שמתחילים לבנות.")]),
 dict(n=4, title="דוגמה אמיתית 1: שלבים 1 עד 4", time="2:30", acc="#10B981",
  screen="הדוגמה: Instant Credit Card Freeze באפליקציית בנקאות. ארבעה כרטיסים (2×2), כל אחד עם דמות מדברת, בועת דיבור ומי מקבל את המסר.",
  clicks=["אין לחיצות בשקף הזה. מדברים לפי הסדר: שמאל-עליון, ימין-עליון, שמאל-תחתון, ימין-תחתון.",
          "תקרא את בועת הדיבור בקול כמו דמות. זה עובד טוב עם הקהל.",
          "בסוף כל כרטיס תצביע על שורת \"Handed to\" (למי זה עובר)."],
  script=[
   "בואו ניקח פיצ'ר אמיתי: הקפאת כרטיס אשראי באפליקציית בנק. שלב אחד: העסק מגיע ל-PM ואומר: \"למי שאיבד כרטיס יש 20 דקות המתנה בשיחת תמיכה. אנחנו צריכים אפשרות עצמאית להקפיא.\" שימו לב: זו בעיה, לא פתרון.",
   "שלב שניים: ה-PM כותב PRD ופונה לאנשי התכנון: \"לחיצה על Freeze במסך הבית ואימות FaceID. אפשר לספק ברבעון 2?\" הוא שואל את ה-Project Manager על זמן ואת הארכיטקט על היתכנות.",
   "שלב שלוש: ה-Project Manager מסתכל על כל הצוותים ואומר ל-Group Lead: \"יש חלון של שלושה שבועות. מובייל, Backend ואבטחה צריכים להתיישר עד שבוע 2.\" זה תיאום, לא קוד.",
   "שלב ארבע: הארכיטקט מוסר ל-Team Leads את ה-HLD: מהמובייל לשירות הכרטיסים ואירוע CardFrozen ב-Kafka. עכשיו כל צוות יודע איפה החלק שלו.",
  ],
  study=[
   ("למה הבעיה ולא הפתרון?","ב-Business מתארים בעיה (המתנה של 20 דקות) והמטרה. ה-PM בוחר את הפתרון (הקפאה עצמאית). ההפרדה הזו מאפשרת לחשוב על פתרונות אחרים."),
   ("FaceID / ביומטרי","אימות ביומטרי נמצא בפיצ'רים רגישים. שים לב: הצוות לא רק \"מוסיף כפתור\", צריך לחשוב על אבטחה ועל מה קורה אם האימות נכשל."),
   ("רבעון (Q2) ותלויות","חברות מתכננות ברבעונים. תלויות (dependencies) = משימות של צוות אחד שתלויות בצוות אחר, למשל מובייל שצריך שה-API של ה-Backend יהיה מוכן."),
   ("למה הארכיטקט מדבר עם Team Leads ולא עם מפתחים?","כי ה-Team Lead אחראי לתרגם את התכנון לעבודה של הצוות. ברמה של ארגון גדול אי אפשר לנהל שיחה עם כל מפתח."),
   ("CardFrozen event","הפעולה \"הקפאה\" מפרסמת אירוע. שירות התראות יכול לשלוח הודעה למשתמש, וצוות ההונאות יכול לעדכן מערכות, בלי שירות הכרטיסים יודע על זה."),
  ],
  qa=[("בפועל זה לוקח כל כך הרבה אנשים?","בארגון גדול כן, ולכן כל כך חשוב להבין את התפקידים. בחברה קטנה כמה מהשלבים קורים בשיחה אחת."),
      ("מה אם הצוות לא מספיק בזמן?","ה-Project Manager ו-Group Lead מקבלים את זה מוקדם דרך עדכונים (ראה שקף 6) ומחליטים: להזיז תאריך, להוריד scope או להוסיף אנשים.")]),
 dict(n=5, title="דוגמה אמיתית 2: שלבים 5 עד 7", time="2:30", acc="#10B981",
  screen="שלושה כרטיסים. כרטיס 5: ה-Group Lead מעביר ל-Team Lead, עם תוכנית קיבולת. כרטיס 6: ה-Team Lead מעביר ל-UX, למפתחים ול-QA, עם חמש כרטיסיות Jira. כרטיס 7: המפתחים, ה-QA וה-DevOps מוסרים למשתמשים, עם מתג Rollout, טלפון ומונה אחוזים.",
  clicks=["קרא את שלבים 5 ו-6 משמאל לימין, והצבע על תוכנית הקיבולת ועל רשימת ה-Jira.",
          "בכרטיס 7 לחץ על \"10% Canary\" (ברירת מחדל) והראה שרק 10% מהמשתמשים מקבלים את הפיצ'ר.",
          "לחץ על \"100% Live\": הפס מתמלא, הטלפון מציג \"Card frozen\" ושיחות התמיכה יורדות.",
          "הערה: המספרים בכרטיס 7 (שגיאות 0, ירידה של 9% / 38% בשיחות) הם להמחשה בלבד. אל תציג אותם כנתונים אמיתיים."],
  script=[
   "שלב חמש: ה-Group Lead מקצה אנשים: שני מפתחי Backend ושניים של מובייל בספרינט 14, ומשהו שאפשר לדחות, כמו אנימציות נוספות, עובר לספרינט 15. כך מגינים על התאריך.",
   "שלב שש: ה-Team Lead מפצל לחמש כרטיסיות ב-Jira ונותן להן הערות: \"שימו לב ללחיצה כפולה, ושה-PR יהיה מוכן עד יום רביעי.\" זה המקום שבו המשימה מגיעה אליכם.",
   "ושלב שבע, הכי מעניין: המפתחים, ה-QA וה-DevOps מוציאים את הפיצ'ר. אבל לא לכולם בבת אחת. [לחץ על 10% Canary] קודם הוא נפתח ל-10 אחוז מהמשתמשים. מסתכלים על שגיאות ועל מדדים.",
   "[לחץ על 100% Live] ורק כשהכול נקי, פותחים לכולם. והמטרה העסקית שלנו מהשקף הראשון – ירידה בשיחות תמיכה – מתחילה להתממש. אם משהו נשבר ב-10 אחוז, מכבים את הדגל ואף אחד אחר לא נפגע.",
  ],
  study=[
   ("Capacity ו-Sprint","Capacity = כמה עבודה הצוות יכול לקחת בספרינט (בדרך כלל שבועיים). כשמגבילים את ה-scope, דוחים דברים \"נחמדים\" לספרינט הבא."),
   ("BE ו-Mobile","BE = Backend (שירותים, API, בסיסי נתונים). Mobile = אפליקציית iOS/Android/React Native. הפיצ'ר צריך את שניהם."),
   ("Jira ticket","יחידת עבודה: כותרת, תיאור, קריטריוני קבלה (acceptance criteria), בעלים וסטטוס. כרטיס טוב קטן וברור."),
   ("Idempotency","פעולה אידמפוטנטית נותנת אותה תוצאה גם אם מבצעים אותה פעמיים. כאן: אם המשתמש לוחץ פעמיים על Freeze, הכרטיס יהיה מוקפא פעם אחת, בלי שגיאה ובלי פעולה כפולה. בדרך כלל מממשים עם מפתח ייחודי לבקשה (idempotency key)."),
   ("Pull Request (PR)","בקשה למזג את השינוי שלך ל-main. מישהו אחר קורא את הקוד, מעיר, ורק אז מאשר. זה Code Review."),
   ("Feature Flag","מתג בקוד שמאפשר להדליק או לכבות פיצ'ר בלי לפרוס גרסה חדשה."),
   ("Canary release","פריסה הדרגתית: קודם לאחוז קטן של משתמשים, מנטרים, ואם הכול טוב מגדילים. השם מגיע מהקנרית במכרה."),
   ("ניטור (Monitoring)","דשבורדים והתראות על שגיאות, זמני תגובה ושימוש. בלי זה לא יודעים אם הפיצ'ר עובד."),
  ],
  qa=[("מה קורה אם יש באג ב-10%?","מכבים את ה-Feature Flag (Rollback) ו-90% מהמשתמשים לא הושפעו בכלל. מתקנים ופורסים שוב."),
      ("מי מחליט להגדיל מ-10% ל-100%?","בדרך כלל צוות הפיצ'ר יחד עם ה-DevOps/SRE, לפי מדדים שהוגדרו מראש (שגיאות, ביצועים)."),
      ("למה לא לפרוס לכולם מיד?","כי הבדיקות לא תופסות הכול. משתמשים אמיתיים מוצאים בעיות אחרות, ופריסה הדרגתית מגבילה את הנזק.")]),
 dict(n=6, title="איך אנחנו עובדים יחד", time="2:00", acc="#F59E0B",
  screen="ארבעה כרטיסים (2×2), לכל אחד תרשים: Scrum & 2-Week Sprints, Dual-Track Agile, Design Before Code, CI/CD & Feature Flags.",
  clicks=["אין לחיצות. עבור על הכרטיסים לפי הסדר 1 עד 4.",
          "בכל כרטיס הצבע על התרשים ותקרא את שני הסעיפים מתחתיו, ואז התקדם."],
  script=[
   "ארבעה דברים שאתם תפגשו מהיום הראשון. אחד: Scrum וספרינטים של שבועיים. העבודה זזה על לוח – To Do, In Progress, Review, Done – ובכל בוקר יש Standup קצר של כמה דקות כדי לראות מי חסום.",
   "שתיים: Dual-Track. בזמן שאתם בונים את ספרינט N, ה-PM וה-UX כבר מתכננים את ספרינט N+2. ככה תמיד יש לכם משימות מוכנות ולא מחכים.",
   "שלוש: תכנון לפני קוד. HLD, אחר כך LLD, אחר כך קוד, ואז Pull Request. כל שינוי נבדק על ידי עוד זוג עיניים לפני שהוא נכנס.",
   "וארבע: CI/CD ו-Feature Flags. בדיקות אוטומטיות רצות על כל push, ופריסה נעשית בהדרגה – חמישה אחוז, ואז עוד ועוד – עם אפשרות לכבות בלחיצה. זה מה שמאפשר לשחרר מהר בלי לפחד.",
  ],
  study=[
   ("Scrum","מסגרת עבודה: ספרינטים באורך קבוע (כאן שבועיים), תכנון ספרינט, Daily Standup, סקירה בסוף (review) ורטרוספקטיבה. הלוח הוא כלי הניהול המרכזי."),
   ("Daily Standup","פגישה קצרה (בדרך כלל עד 15 דקות): מה עשיתי, מה אעשה, מה חוסם אותי. המטרה לחשוף חסימות, לא דיווח לבוס. על השקף כתוב 15 דקות, אבל בפועל לרוב זה קצר יותר."),
   ("Dual-Track Agile","שני מסלולים במקביל: Discovery (חקר ועיצוב: PM ו-UX) ו-Delivery (בנייה: מפתחים). Discovery תמיד מקדים את Delivery בספרינט או שניים."),
   ("CI/CD","CI (Continuous Integration): כל שינוי מתמזג לקוד המשותף ורצות בדיקות אוטומטיות. CD (Continuous Delivery/Deployment): הקוד שעבר בדיקות נפרס אוטומטית או בלחיצת כפתור."),
   ("Code Review","קריאה של הקוד של מישהו אחר לפני מיזוג. תופס באגים, מפיץ ידע ומשפר איכות. בתור ג'וניור גם תקבלו וגם תתנו הערות."),
  ],
  qa=[("אנחנו חייבים לעבוד ב-Scrum?","לא בכל חברה. יש Kanban ושילובים. הרעיון הכללי – חלוקה לחלקים קטנים, סנכרון תכוף ושיפור מתמשך – נשאר."),
      ("מה ההבדל בין Delivery ל-Deployment?","Delivery = הקוד מוכן לפריסה בכל רגע. Deployment = הוא באמת עולה לפרודקשן. בחלק מהחברות זה אוטומטי לגמרי ובחלק דורש אישור ידני.")]),
 dict(n=7, title="מי עוזר לי? (Survival Guide)", time="2:00", acc="#F43F5E",
  screen="ארבעה תרחישים עם איורים: כרטיס Jira לא ברור, API של צוות אחר לא מוכן, תקוע בקוד או מחכה ל-PR, משהו נשבר בפרודקשן. לכל אחד: עם מי לדבר. למטה באנר סיכום.",
  clicks=["אין לחיצות. תקרא את התרחישים בקול ותשאל את הקהל: \"מה הייתם עושים?\" לפני שאתה חושף את התשובה.",
          "בסוף הצבע על הבאנר הכחול ותקרא אותו.",
          "אחרי השקף: אפשר לחזור אחורה עם חץ שמאלה, או ללחוץ על נקודות הניווט בתחתית, לשאלות."],
  script=[
   "ועכשיו החלק שהכי יעזור לכם בשבוע הראשון: למי פונים. תרחיש ראשון: כרטיס ב-Jira לא ברור. אל תנחשו. תשאלו את ה-Team Lead, ואם צריך את ה-PM: מה המשתמש צריך פה?",
   "תרחיש שני: ה-API של צוות אחר לא מוכן. תגידו את זה מוקדם ל-Team Lead, והוא יפנה לארכיטקט או ל-Project Manager שמנהלים תלויות. זה לא כישלון שלכם.",
   "תרחיש שלישי: אתם תקועים בקוד או מחכים ל-PR. תנסו לבד תקופה סבירה, ואז שאלו את ה-Team Lead או מפתח בכיר. מי ששואל בזמן מתקדם מהר יותר ממי שיושב שעות לבד.",
   "ותרחיש רביעי: משהו נשבר בפרודקשן. קודם מודיעים ל-Team Lead ול-DevOps, ואז מתקנים. הסתרה היא הדבר היחיד שאי אפשר לתקן. ואם יש Feature Flag – מכבים אותו.",
   "[הצבע על הבאנר] ואם אתם זוכרים רק דבר אחד מהיום: ג'וניורים טובים כותבים קוד שעובד. מהנדסים שמתקדמים מהר מבינים את המשתמש ואת הבעיה העסקית שמאחורי הכרטיס. תודה רבה, אשמח לשאלות.",
  ],
  study=[
   ("כלל אצבע \"30 דקות\"","השקף אומר: נסה לבד כ-30 דקות ואז שאל. זה כלל אצבע, לא חוק. תדגיש שעדיף לשאול מוקדם מדי מאשר מאוחר מדי, ושכדאי להגיע עם מה ניסית כבר."),
   ("איך שואלים טוב","מה ניסיתי, מה ציפיתי שיקרה, מה קרה בפועל, איפה אני חושב שהבעיה. שאלה כזו חוסכת זמן לכולם."),
   ("תקרית בפרודקשן","מדווחים מיד, לא מנסים להסתיר או לתקן בשקט. בדרך כלל יש תהליך: כיבוי הדגל או Rollback, ואחר כך תחקיר (postmortem) בלי האשמות."),
   ("SRE","Site Reliability Engineer. מהנדס שמטרתו יציבות ואמינות של מערכות פרודקשן, עם דגש על אוטומציה, ניטור והתראות."),
   ("המשפט הסוגר","\"Great juniors write working code; fast-growing engineers understand the user and business problem behind the ticket.\" כדאי לשנן אותו, כדי להגיד אותו בלי לקרוא."),
  ],
  qa=[("ואם ה-Team Lead עסוק או לא זמין?","פונים לחבר בכיר בצוות או לערוץ הצוות. ואם זה דחוף (פרודקשן) – לפי נוהל התקריות של החברה."),
      ("איך אני מקבל גישה להבנת המשתמש?","שואלים את ה-PM, צופים בנתונים או במחקרי משתמשים, ומנסים את המוצר בעצמכם כמו משתמש.")]),
]

import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from extra import patch
SLIDES = patch(SLIDES)

GLOSS = [
 ("API Gateway","נקודת כניסה אחת לבקשות ל-Backend; אימות וניתוב."),
 ("Canary","פריסה לאחוז קטן של משתמשים לפני כולם."),
 ("CI/CD","בדיקות ופריסה אוטומטיות על כל שינוי."),
 ("Code Review / PR","קריאת קוד של אחרים לפני מיזוג."),
 ("Dual-Track","Discovery (תכנון) ו-Delivery (בנייה) במקביל."),
 ("Edge case","מצב קצה לא רגיל שצריך לטפל בו."),
 ("Feature Flag","מתג להדלקה/כיבוי של פיצ'ר בלי פריסה."),
 ("HLD / LLD","תכנון ברמת מערכת / ברמת קוד ומשימות."),
 ("Idempotency","אותה תוצאה גם אם הפעולה מתבצעת כמה פעמים."),
 ("Jira","מערכת ניהול משימות."),
 ("Kafka","פלטפורמת אירועים; שירותים מפרסמים ומאזינים."),
 ("PRD","מסמך דרישות מוצר של ה-PM."),
 ("Rollback","חזרה לגרסה/מצב קודם כשיש בעיה."),
 ("Sprint","מחזור עבודה קבוע, כאן שבועיים."),
 ("SRE / DevOps","אחריות על פריסה, יציבות וניטור."),
]

def li(items): return "<ul>" + "".join(f"<li>{e(x)}</li>" for x in items) + "</ul>"

def slide_html(s):
    sc = "".join(f"<p>{e(p)}</p>" for p in s['script'])
    study = "".join(f"<div class='term'><b>{e(t)}</b><span>{e(d)}</span></div>" for t,d in s['study'])
    qa = ""
    if s['qa']:
        qa = "<h4>שאלות שעלולות לעלות</h4>" + "".join(f"<div class='qa'><div class='q'>{e(q)}</div><div class='a'>{e(a)}</div></div>" for q,a in s['qa'])
    return f"""
<section id="s{s['n']}" style="--acc:{s['acc']}">
  <header><span class="num">{s['n']}</span><h2>{e(s['title'])}</h2><span class="time">⏱ {s['time']}</span></header>
  <div class="grid">
    <div class="card"><h3>מה רואים על המסך</h3><p>{e(s['screen'].replace(' ← ',' ואז '))}</p><h3>מה ללחוץ</h3>{li(s['clicks'])}</div>
    <div class="card script"><h3>מה להגיד (תסריט)</h3>{sc}<p class="hint">הסוגריים המרובעים הם הוראות במה, לא טקסט להקראה. אפשר לדבר בחופשיות: חשוב שהמסרים והמונחים יהיו נכונים.</p></div>
  </div>
  <div class="card"><h3>מה צריך לדעת ולהבין (Study Guide)</h3><div class="terms">{study}</div>{qa}</div>
</section>"""

toc = "".join(f"<a href='#s{s['n']}'><b>{s['n']}</b>{e(s['title'])}<i>{s['time']}</i></a>" for s in SLIDES)
gl = "".join(f"<div class='term'><b>{e(a)}</b><span>{e(b)}</span></div>" for a,b in GLOSS)
body = "".join(slide_html(s) for s in SLIDES)

HTML = f"""<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>מדריך הדובר: From Idea to App</title>
<style>
:root{{--bg:#F8FAFC;--ink:#0F172A;--mut:#64748B;--line:#E2E8F0}}
*{{box-sizing:border-box}}
body{{margin:0;background:var(--bg);color:var(--ink);font-family:"Segoe UI","Heebo","Assistant",Arial,sans-serif;line-height:1.65;font-size:17px}}
.wrap{{max-width:1100px;margin:0 auto;padding:24px 20px 80px}}
.top{{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}}
h1{{font-size:34px;margin:8px 0 4px;letter-spacing:-.5px}}
.sub{{color:var(--mut);margin:0 0 16px}}
.btn{{display:inline-block;background:#2563EB;color:#fff;text-decoration:none;border-radius:999px;padding:9px 18px;font-weight:700;font-size:15px}}
nav{{position:sticky;top:0;z-index:5;background:rgba(248,250,252,.95);backdrop-filter:blur(6px);padding:10px 0;border-bottom:1px solid var(--line);display:flex;gap:8px;overflow-x:auto;margin-bottom:20px}}
nav a{{white-space:nowrap;text-decoration:none;color:var(--ink);background:#fff;border:1px solid var(--line);border-radius:999px;padding:6px 14px;font-size:14px;font-weight:600}}
nav a b{{display:inline-block;width:22px;height:22px;line-height:22px;text-align:center;border-radius:50%;background:#2563EB;color:#fff;margin-inline-end:6px;font-size:13px}}
nav a i{{font-style:normal;color:var(--mut);margin-inline-start:6px;font-size:12px}}
.card{{background:#fff;border:1px solid var(--line);border-radius:16px;padding:20px 24px;box-shadow:0 1px 2px rgba(15,23,42,.05)}}
.card h3{{margin:14px 0 6px;font-size:15px;color:var(--acc,#2563EB);text-transform:none;letter-spacing:.2px}}
.card h3:first-child{{margin-top:0}}
.card h4{{margin:20px 0 8px;font-size:15px}}
.card p{{margin:6px 0 10px}}
.card ul{{margin:4px 0 0;padding-inline-start:22px}}
.card li{{margin:4px 0}}
section{{margin:34px 0}}
section>header{{display:flex;align-items:center;gap:12px;margin-bottom:12px;border-bottom:3px solid var(--acc);padding-bottom:10px}}
section h2{{margin:0;font-size:26px;flex:1}}
.num{{width:38px;height:38px;border-radius:50%;background:var(--acc);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800}}
.time{{background:#fff;border:1px solid var(--line);border-radius:999px;padding:4px 12px;font-weight:700;font-size:14px}}
.grid{{display:grid;grid-template-columns:1fr 1.25fr;gap:16px;margin-bottom:16px}}
@media(max-width:860px){{.grid{{grid-template-columns:1fr}}}}
.script{{background:#FFFBEB;border-color:#FDE68A}}
.script p{{font-size:18px}}
.script .hint{{font-size:13px;color:var(--mut)}}
.terms{{display:grid;grid-template-columns:1fr 1fr;gap:10px}}
@media(max-width:860px){{.terms{{grid-template-columns:1fr}}}}
.term{{background:#F8FAFC;border:1px solid var(--line);border-radius:12px;padding:10px 14px}}
.term b{{display:block;color:var(--acc,#2563EB);margin-bottom:2px}}
.term span{{font-size:15.5px}}
.qa{{border-inline-start:4px solid var(--acc);background:#F8FAFC;border-radius:8px;padding:8px 14px;margin:8px 0}}
.q{{font-weight:700}}
.a{{color:#334155;font-size:15.5px}}
.intro .grid{{margin-bottom:0}}
.timeline{{display:flex;border-radius:12px;overflow:hidden;margin:12px 0;font-size:12px;font-weight:700;color:#fff;direction:ltr}}
.timeline div{{padding:8px 0;text-align:center}}
footer{{color:var(--mut);font-size:14px;text-align:center;margin-top:40px}}
@media print{{nav,.btn{{display:none}}section{{break-inside:avoid}}body{{font-size:14px}}}}
</style></head>
<body><div class="wrap">
<div class="top"><div><h1>מדריך הדובר: From Idea to App</h1><p class="sub">תסריט ומדריך לימוד לכל שקף. 15 דקות, 11 שקפים.</p></div>
<a class="btn" href="./index.html" target="_blank">פתח את המצגת ↗</a></div>
<nav>{toc}<a href="#gloss">מילון</a></nav>

<div class="card intro">
 <h3>לפני שמתחילים</h3>
 <ul>
  <li>פתח את המצגת במסך מלא (F11 או Ctrl+Cmd+F). היא מתאימה את עצמה לכל גודל מסך, בלי גלילה.</li>
  <li>ניווט: חץ ימינה או רווח = הבא, חץ שמאלה = הקודם. אפשר גם ללחוץ על הנקודות או הכפתורים בתחתית.</li>
  <li>הטיימר למטה מתחיל ב-15:00 ונדלק רק בלחיצה על ▶. מתחת ל-2 דקות הוא הופך לאדום.</li>
  <li>אינטראקציות (לחיצות) קיימות בשקפים 2, 3, 4, 5, 7 ו-8. כל השאר הם שקפי הסבר שעוברים עליהם בקול.</li>
  <li>הסיפור הראשון בשקף 8 (כפתור ה-CSV) בדוי, ומסומן כך על השקף. Knight Capital אמיתי ומתועד. פרטים בשקף 8 למטה.</li>
  <li>המצגת באנגלית והתסריט בעברית. המונחים המקצועיים נשארים באנגלית בכוונה, כי זה מה שיגידו להם בעבודה.</li>
 </ul>
 <h3>חלוקת זמן</h3>
 <div class="timeline">
  <div style="width:5.00%;background:#2563EB">1</div><div style="width:11.67%;background:#2563EB">2</div><div style="width:8.33%;background:#06B6D4">3</div><div style="width:10.00%;background:#10B981">4</div><div style="width:6.67%;background:#10B981">5</div><div style="width:10.00%;background:#10B981">6</div><div style="width:10.00%;background:#10B981">7</div><div style="width:8.33%;background:#2563EB">8</div><div style="width:6.67%;background:#F59E0B">9</div><div style="width:6.67%;background:#F59E0B">10</div><div style="width:10.00%;background:#F43F5E">11</div><div style="width:6.67%;background:#94A3B8">Q</div>
 </div>
 <p style="font-size:14px;color:var(--mut);margin:0">סה"כ 14:00 לשקפים ודקה לשאלות וסיכום. אם אתה נגמר בזמן: דלג על שקף 5 (Funnel) וקצר את שקף 9 (How we work), וקבל כמעט שלוש דקות. אל תוותר על שקפים 3, 4 ו-11, אלה החלקים החדשים והחשובים. בשקף 8 תבחר סיפור אחד.</p>
</div>

{body}

<section id="gloss" style="--acc:#475569"><header><span class="num">A–Z</span><h2>מילון מהיר</h2></header>
<div class="card"><div class="terms">{gl}</div></div></section>
<footer>נבנה עבור ההרצאה "From Idea to App: The Human Journey"</footer>
</div></body></html>"""
open('docs/guide.html','w',encoding='utf-8').write(HTML)
print(len(HTML))
