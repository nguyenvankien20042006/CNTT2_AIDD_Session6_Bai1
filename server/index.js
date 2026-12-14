import {createServer} from 'node:http';
import {db} from './db.js';

const send = (response, status, body) => {
  response.writeHead(status, {'content-type': 'application/json; charset=utf-8'});
  response.end(JSON.stringify(body));
};

const readJson = async (request) => {
  let raw = '';
  for await (const chunk of request) raw += chunk;
  if (!raw) return {};
  return JSON.parse(raw);
};

const selectBookingSql = `
  SELECT
    b.id,
    b.room_id AS roomId,
    r.name AS roomName,
    b.owner,
    b.title,
    b.date,
    b.start_time AS startTime,
    b.end_time AS endTime,
    b.status
  FROM bookings b
  JOIN rooms r ON r.id = b.room_id
`;

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');

  if (request.method === 'GET' && url.pathname === '/api/rooms') {
    return send(response, 200, db.prepare('SELECT id, name, capacity FROM rooms ORDER BY id ASC').all());
  }

  if (request.method === 'GET' && url.pathname === '/api/bookings') {
    const date = url.searchParams.get('date');
    const owner = url.searchParams.get('owner');
    const conditions = [];
    const params = [];

    if (date) {
      conditions.push('b.date = ?');
      params.push(date);
      conditions.push("b.status != 'cancelled'");
    }
    if (owner) {
      conditions.push('b.owner = ?');
      params.push(owner);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const rows = db
      .prepare(`${selectBookingSql} ${whereClause} ORDER BY b.date ASC, b.start_time ASC, b.id ASC`)
      .all(...params);
    return send(response, 200, rows);
  }

  if (request.method === 'POST' && url.pathname === '/api/bookings') {
    let payload;
    try {
      payload = await readJson(request);
    } catch {
      return send(response, 400, {error: 'Dữ liệu gửi lên không hợp lệ'});
    }

    const {roomId, owner, title, date, startTime, endTime} = payload;
    const numericRoomId = Number(roomId);
    const trimmedOwner = typeof owner === 'string' ? owner.trim() : '';
    const trimmedTitle = typeof title === 'string' ? title.trim() : '';

    if (
      !Number.isInteger(numericRoomId) ||
      numericRoomId <= 0 ||
      !trimmedOwner ||
      !trimmedTitle ||
      !date ||
      !startTime ||
      !endTime ||
      endTime <= startTime
    ) {
      return send(response, 400, {error: 'Thông tin chưa hợp lệ'});
    }

    const room = db.prepare('SELECT id FROM rooms WHERE id = ?').get(numericRoomId);
    if (!room) {
      return send(response, 404, {error: 'Không tìm thấy phòng họp'});
    }

    const clash = db
      .prepare(
        "SELECT id FROM bookings WHERE room_id = ? AND date = ? AND status != 'cancelled' AND start_time < ? AND end_time > ?",
      )
      .get(numericRoomId, date, endTime, startTime);
    if (clash) {
      return send(response, 409, {error: 'Phòng đã có người đặt trong giờ này'});
    }

    const result = db
      .prepare(
        "INSERT INTO bookings (room_id, owner, title, date, start_time, end_time, status) VALUES (?, ?, ?, ?, ?, ?, 'booked')",
      )
      .run(numericRoomId, trimmedOwner, trimmedTitle, date, startTime, endTime);

    return send(response, 201, {ok: true, id: Number(result.lastInsertRowid)});
  }

  const cancelMatch = url.pathname.match(/^\/api\/bookings\/(\d+)\/cancel$/);
  if ((request.method === 'PATCH' || request.method === 'POST') && cancelMatch) {
    const bookingId = Number(cancelMatch[1]);
    const existing = db.prepare('SELECT id, owner, status FROM bookings WHERE id = ?').get(bookingId);
    if (!existing) {
      return send(response, 404, {error: 'Không tìm thấy lịch đặt phòng'});
    }
    if (existing.owner !== 'Nam') {
      return send(response, 403, {error: 'Bạn không có quyền hủy lịch này'});
    }

    db.prepare("UPDATE bookings SET status = 'cancelled' WHERE id = ?").run(bookingId);
    const updated = db.prepare(`${selectBookingSql} WHERE b.id = ?`).get(bookingId);
    return send(response, 200, {ok: true, booking: updated});
  }

  return send(response, 404, {error: 'Không tìm thấy'});
}).listen(5191, () => console.log('API: http://localhost:5191'));
