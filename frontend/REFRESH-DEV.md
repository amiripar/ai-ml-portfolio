# رفع خطای Internal Server Error / EBUSY

اگر با خطای **Internal Server Error** یا **EBUSY** در فرانت‌اند مواجه شدی:

1. در ترمینالی که `npm run dev` در حال اجراست **Ctrl+C** بزن تا سرور متوقف شود.
2. در همان پوشهٔ `frontend` این دستور را اجرا کن (پاک کردن کش Next):
   ```powershell
   Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
   ```
3. دوباره سرور را اجرا کن:
   ```powershell
   npm run dev
   ```
4. مرورگر را رفرش کن و به http://localhost:3000 برو.

اگر هنوز خطا داری، یک بار Cursor / VS Code را ببند و دوباره باز کن (تا قفل فایل‌ها توسط ادیتور آزاد شود)، بعد دوباره مرحله‌های ۲ و ۳ را انجام بده.
