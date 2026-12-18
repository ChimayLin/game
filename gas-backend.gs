// Google Apps Script (Code.gs) - 純 HTTP 多人同步後端（約 30 行）
// 部署方式：貼到 script.google.com → 右上角「部署」→「新增部署作業」→「網頁應用程式」
// 執行身分：我 ｜ 誰可以存取：所有人 → 複製產出的「網頁應用程式網址」貼回遊戲即可

const CACHE = CacheService.getScriptCache();
const TTL_SECONDS = 21600; // 6 小時

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

function doGet(e) {
  const room = String((e && e.parameter && e.parameter.room) || "default").replace(
    /[^A-Za-z0-9_-]/g,
    "",
  );
  const raw = CACHE.get("room_" + room);
  if (!raw) return jsonOut({ exists: false });
  return jsonOut({ exists: true, record: JSON.parse(raw) });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    const body = JSON.parse(e.postData.contents);
    const room = String(body.room || "default").replace(/[^A-Za-z0-9_-]/g, "");
    const key = "room_" + room;
    const raw = CACHE.get(key);
    const current = raw ? JSON.parse(raw) : null;

    // 強制建立／重置房間，或檢查版本號避免兩人同時點覆蓋彼此
    if (!body.force && current && body.expectedRev !== current.rev) {
      return jsonOut({ ok: false, conflict: true, record: current });
    }

    const nextRev = current ? current.rev + 1 : 1;
    const record = {
      rev: nextRev,
      ts: Date.now(),
      config: body.config,
      state: body.state,
      seatClaims: body.seatClaims || {},
      strictTurn: body.strictTurn !== false,
    };

    CACHE.put(key, JSON.stringify(record), TTL_SECONDS);
    return jsonOut({ ok: true, record: record });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
