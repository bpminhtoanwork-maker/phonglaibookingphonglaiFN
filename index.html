let bookings = JSON.parse(localStorage.getItem('homestay_db_v24')) || [];
let users = JSON.parse(localStorage.getItem('homestay_users')) || [];
let currentUser = JSON.parse(localStorage.getItem('homestay_current_user')) || null;
const roomsCount = 10;
let weeklyOffset = 0;

// --- KHỞI TẠO ---
function init() {
    if (currentUser) {
        document.getElementById('auth-screen').classList.add('hidden');
        document.getElementById('main-app').classList.remove('hidden');
        document.getElementById('user-display').innerText = `Chủ nhà: ${currentUser.name}`;
        renderRooms();
    }
    const rSelect = document.getElementById('bk-room-id');
    if (rSelect) {
        rSelect.innerHTML = "";
        for (let i = 1; i <= roomsCount; i++) rSelect.innerHTML += `<option value="R${i}">Phòng R${i}</option>`;
    }
}

// --- AUTH LOGIC ---
function toggleAuthMode() {
    const fields = document.getElementById('register-fields'), btn = document.getElementById('auth-btn'), toggle = document.getElementById('auth-toggle-btn');
    if(fields.classList.contains('hidden')) {
        fields.classList.remove('hidden'); btn.innerText = "ĐĂNG KÝ"; toggle.innerText = "Quay lại Đăng nhập";
    } else {
        fields.classList.add('hidden'); btn.innerText = "ĐĂNG NHẬN"; toggle.innerText = "Đăng ký tài khoản";
    }
}

function handleAuth() {
    const phone = document.getElementById('auth-phone').value.trim();
    const isRegister = !document.getElementById('register-fields').classList.contains('hidden');
    if (!phone) return showToast("Nhập số điện thoại!", "error");

    if (isRegister) {
        const name = document.getElementById('auth-name').value.trim();
        if (!name) return showToast("Nhập tên!", "error");
        users.push({ phone, name });
        localStorage.setItem('homestay_users', JSON.stringify(users));
        showToast("Đã đăng ký!"); toggleAuthMode();
    } else {
        const user = users.find(u => u.phone === phone);
        if (!user) return showToast("SĐT chưa đăng ký!", "error");
        currentUser = user;
        localStorage.setItem('homestay_current_user', JSON.stringify(user));
        init();
    }
}

function logout() { localStorage.removeItem('homestay_current_user'); location.reload(); }

// --- LOGIC SƠ ĐỒ PHÒNG (12H & 14H) ---
function renderRooms() {
    const gOcc = document.getElementById('grid-occupied'), gOut = document.getElementById('grid-checkout'), gIn = document.getElementById('grid-checkin');
    gOcc.innerHTML = ''; gOut.innerHTML = ''; gIn.innerHTML = '';
    
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    const h = now.getHours();

    for(let i=1; i<=roomsCount; i++) {
        const rid = `R${i}`;
        // Đang ở: Ngày In <= Today < Ngày Out
        const active = bookings.find(b => rid === b.roomId && (todayStr >= b.checkIn && todayStr < b.checkOut));
        // Trả: Ngày Out là Today VÀ giờ < 12h
        const checkOutToday = bookings.find(b => rid === b.roomId && b.checkOut === todayStr && h < 12);
        // Đến: Ngày In là Today VÀ giờ < 14h
        const checkInToday = bookings.find(b => rid === b.roomId && b.checkIn === todayStr && h < 14);

        if (active) gOcc.innerHTML += createCard(rid, active.name, 'border-red-500');
        if (checkOutToday) gOut.innerHTML += createCard(rid, checkOutToday.name, 'border-orange-500');
        if (checkInToday) gIn.innerHTML += createCard(rid, checkInToday.name, 'border-emerald-500');
    }
}

// --- LOGIC LỊCH TUẦN (1/4 -> 4/4 HIỆN 1,2,3) ---
function renderWeeklyGrid() {
    const table = document.getElementById('table-weekly-grid'), range = document.getElementById('weekly-grid-range');
    table.innerHTML = '';
    let mon = getMonday(new Date()); mon.setDate(mon.getDate() + (weeklyOffset * 7)); mon.setHours(0,0,0,0);
    const dates = []; const header = document.createElement('tr'); header.innerHTML = '<th>Phòng</th>';
    for (let i = 0; i < 7; i++) {
        let d = new Date(mon); d.setDate(mon.getDate() + i);
        const dStr = d.toISOString().split('T')[0]; dates.push(dStr);
        header.innerHTML += `<th>${d.toLocaleDateString('vi-VN', {weekday: 'short', day: '2-digit'})}</th>`;
    }
    table.appendChild(header);
    range.innerText = `${dates[0]} - ${dates[6]}`;

    for (let r = 1; r <= roomsCount; r++) {
        const rid = `R${r}`, row = document.createElement('tr'); row.innerHTML = `<td class="font-black text-indigo-700 bg-slate-50">${rid}</td>`;
        dates.forEach(dt => {
            // LOGIC QUYẾT ĐỊNH: Ngày trên lịch >= CheckIn && Ngày trên lịch < CheckOut
            const b = bookings.find(bk => bk.roomId === rid && (dt >= bk.checkIn && dt < bk.checkOut));
            row.innerHTML += b ? `<td class="cell-booked">${b.name}</td>` : `<td>-</td>`;
        });
        table.appendChild(row);
    }
}

// --- KPI & DETAIL ---
function renderReports() {
    renderWeeklyGrid();
    let rev = 0, sold = 0, count = 0;
    const now = new Date();
    const curMonth = now.toISOString().substring(0, 7);

    bookings.forEach(b => {
        if (b.checkIn.startsWith(curMonth)) {
            rev += b.totalPrice;
            count++;
            const nights = Math.max(1, Math.ceil((new Date(b.checkOut) - new Date(b.checkIn)) / 86400000));
            sold += nights;
        }
    });

    document.getElementById('stat-revenue').innerText = rev.toLocaleString() + 'đ';
    document.getElementById('stat-occupancy').innerText = Math.round((sold / (30 * roomsCount)) * 100) + "%";
    document.getElementById('stat-booking-count').innerText = count;

    const body = document.getElementById('rpt-detail-body'); body.innerHTML = "";
    bookings.forEach(b => {
        const nights = Math.max(1, Math.ceil((new Date(b.checkOut) - new Date(b.checkIn)) / 86400000));
        body.innerHTML += `<tr><td class="p-5 font-black">${b.name}</td><td>${b.phone}</td><td class="text-center font-bold">${b.roomId}</td><td class="text-center">${b.checkIn}</td><td class="text-center">${b.checkOut}</td><td class="text-center">${nights}</td><td class="text-right p-5 font-black">${b.totalPrice.toLocaleString()}đ</td></tr>`;
    });
}

// --- UTILS ---
function addBooking() {
    const name = document.getElementById('bk-name').value.trim(), cin = document.getElementById('bk-in').value, cout = document.getElementById('bk-out').value, rid = document.getElementById('bk-room-id').value;
    if (!name || !cin || !cout) return showToast("Nhập đủ thông tin!", "error");
    if (cin >= cout) return showToast("Ngày trả không hợp lệ!", "error");
    if (bookings.some(b => b.roomId === rid && (cin < b.checkOut && cout > b.checkIn))) return showToast("Trùng lịch!", "error");

    let p = parseInt(document.getElementById('bk-price').value) || 0;
    if(!p) { let c = new Date(cin); while(c < new Date(cout)) { p += (c.getDay()===5||c.getDay()===6)?1500000:1200000; c.setDate(c.getDate()+1); } }
    
    bookings.push({ name, phone: document.getElementById('bk-phone').value, roomId: rid, checkIn: cin, checkOut: cout, totalPrice: p, id: Date.now() });
    localStorage.setItem('homestay_db_v24', JSON.stringify(bookings));
    showToast(`Đã đặt ${rid}`); switchTab('rooms');
}

function autoCalculatePrice() {
    const cin = document.getElementById('bk-in').value, cout = document.getElementById('bk-out').value;
    if(cin && cout) {
        let p = 0, c = new Date(cin);
        while(c < new Date(cout)) { p += (c.getDay()===5||c.getDay()===6)?1500000:1200000; c.setDate(c.getDate()+1); }
        document.getElementById('bk-price').placeholder = p.toLocaleString() + 'đ';
    }
}

function getMonday(d) { d = new Date(d); let day = d.getDay(); return new Date(d.setDate(d.getDate() - day + (day === 0 ? -6 : 1))); }
function createCard(r, n, c) { return `<div class="room-card ${c} p-5 shadow-lg animate-fade-in"><span class="text-xl font-black text-slate-400">${r}</span><p class="font-black truncate mt-3 text-indigo-800">${n}</p></div>`; }
function switchTab(t) {
    document.querySelectorAll('main > section').forEach(s => s.classList.add('hidden'));
    document.getElementById(`sec-${t}`).classList.remove('hidden');
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('tab-active'));
    document.getElementById(`btn-${t}`).classList.add('tab-active');
    if(t === 'rooms') renderRooms(); if(t === 'reports') renderReports();
}
function moveWeeklyGrid(d) { weeklyOffset += d; renderWeeklyGrid(); }
function showToast(m, t='success') { const c = document.getElementById('toast-container'), toast = document.createElement('div'); toast.className = `p-4 rounded-xl text-white shadow-2xl font-bold bg-${t==='success'?'emerald':'rose'}-500`; toast.innerText = m; c.appendChild(toast); setTimeout(() => toast.remove(), 4000); }
function exportToExcel() { const wb = XLSX.utils.table_to_book(document.getElementById('table-detail-export')); XLSX.writeFile(wb, `Report_${new Date().toISOString().split('T')[0]}.xlsx`); }

init();