# C-NET

מרחב עבודה לחישובים לפי נושאים, עם דשבורד, מערכת כניסה (מייל וסיסמה, קוד למייל, Google), אימות דו-שלבי, ואישור מנהל לכל משתמש חדש.

הוראות ההקמה: [SETUP.md](SETUP.md).

| קובץ | תפקיד |
|---|---|
| `index.html` | מבנה הדף ומסך הכניסה |
| `config.js` | כתובת ומפתח של Supabase |
| `assets/app.js` | הדשבורד, הנושאים והמחשבונים |
| `assets/auth.js` | כניסה, הרשמה, אימות דו-שלבי, עמוד החשבון |
| `assets/admin.js` | עמוד הניהול: אישור משתמשים וצפייה בנתונים |
| `assets/backend.js` | הקובץ היחיד שמדבר עם Supabase |
| `assets/expr.js` | חישוב בטוח של נוסחאות בנושאים מותאמים |
| `supabase/schema.sql` | טבלאות, כללי האבטחה ופונקציות הניהול |
| `supabase/make-admin.sql` | הופך אותך למנהל (מריצים פעם אחת) |
| `supabase/notify-setup.sql` | מפעיל התראה במייל על בקשת הצטרפות חדשה |
| `.github/workflows/keepalive.yml` | שומר על פרויקט ה-Supabase פעיל |

## איפה עצרנו (8.12.2026)

בוצע:
- [x] מאגר GitHub והאתר באוויר: https://misrad456.github.io/c-net/
- [x] פרויקט Supabase (פרנקפורט), `schema.sql` הורץ בהצלחה
- [x] `config.js` מחובר לפרויקט

נשאר (לפי SETUP.md):
- [ ] שלב 3.4: ‏Authentication → URL Configuration ‏(Site URL ו-Redirect URLs)
- [ ] שלב 4: ‏Brevo (שליחת מיילים) + מפתח API להתראות
- [ ] שלב 5: הגדרות אבטחה ב-Supabase
- [ ] שלב 6: כניסה עם Google (ואז `googleEnabled: true` ב-`config.js`)
- [ ] שלב 7: ‏Cloudflare Turnstile
- [ ] שלב 8: הרצה ראשונה של המשימה השבועית
- [ ] שלב 9: הרשמה שלי, `make-admin.sql`, ‏`notify-setup.sql`, אימות דו-שלבי
- [ ] שלב 11: בדיקות
- [ ] להוסיף נושאים וחישובים נוספים
