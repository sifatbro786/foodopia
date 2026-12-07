// The one response envelope for every route handler (CLAUDE.md conventions).
//   success: { ok: true, data, meta? }
//   failure: { ok: false, error: { code, message, fields? } }

export function ok(data, { status = 200, meta } = {}) {
    return Response.json(meta ? { ok: true, data, meta } : { ok: true, data }, { status });
}

export function fail(code, message, { status = 400, fields } = {}) {
    return Response.json({ ok: false, error: fields ? { code, message, fields } : { code, message } }, { status });
}
