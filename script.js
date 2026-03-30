let bookings = JSON.parse(localStorage.getItem('homestay_master_v27')) || [];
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

// --- LOGIC SƠ ĐỒ PHÒNG (FIX MỐC GIỜ 12H/14H) ---
function renderRooms() {
    const gOcc = document.getElementById('grid-occupied'), gOut = document.getElementById('grid-checkout'), gIn = document.getElementById('grid-checkin');
    gOcc.innerHTML = ''; gOut.innerHTML = ''; gIn.innerHTML = '';
    
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const todayStr = `${y}-${m}-${d}`; 
    const currentHour = now.getHours();

    for(let i=1; i<=roomsCount; i++) {
        const rid = `R${i}`;
        // 1. ĐANG Ở: Today nằm trong [CheckIn, CheckOut)
        const active = bookings.find(b => rid === b.roomId && (todayStr >= b.checkIn && todayStr < b.checkOut));
        // 2. SẮP TRẢ: Out là hôm nay VÀ chưa tới 12h trưa
        const checkingOut = bookings.find(b => rid === b.roomId && b.checkOut === todayStr && currentHour < 12);
        // 3. SẮP ĐẾN: In là hôm nay VÀ chưa tới 14h chiều
        const checkingIn = bookings.find(b => rid === b.roomId && b.checkIn === todayStr && currentHour < 14);

        if (active) gOcc.innerHTML += createCard(rid, active.name, 'border-red-500');
        if (checkingOut) gOut.innerHTML += createCard(rid, checkingOut.name, 'border-orange-500');
        if (checkingIn) gIn.innerHTML += createCard(rid, checkingIn.name, 'border-emerald-500');
    }
}

// --- LOGIC LỊCH TUẦN (FIX LOGIC ĐÊM 1/4 - 4/4) ---
function renderWeeklyGrid() {
    const table = document.getElementById('table-weekly-grid'), rangeLabel = document.getElementById('weekly-grid-range');
    table.innerHTML = '';
    let mon = getMonday(new Date()); mon.setDate(mon.getDate() + (weeklyOffset * 7));
    const dates = []; const header = document.createElement('tr'); header.innerHTML = '<th>Phòng</th>';
    for (let i = 0; i < 7; i++) {
        let dObj = new Date(mon); dObj.setDate(mon.getDate() + i);
        const dStr = `${dObj.getFullYear()}-${String(dObj.getMonth()+1).padStart(2,'0')}-${String(dObj.getDate()).padStart(2,'0')}`;
        dates.push(dStr);
        header.innerHTML += `<th>${dObj.toLocaleDateString('vi-VN', {weekday: 'short', day: '2-digit'})}</th>`;
    }
    table.appendChild(header);
    rangeLabel.innerText = `${dates[0]} - ${dates[6]}`;
    for (let r = 1; r <= roomsCount; r++) {
        const rid = `R${r}`, row = document.createElement('tr'); row.innerHTML = `<td class="font-black text-indigo-700 bg-slate-50">${rid}</td>`;
        dates.forEach(dt => {
            // ĐÚNG LOGIC: dt >= CheckIn && dt < CheckOut
            const b = bookings.find(bk => bk.roomId === rid && (dt >= bk.checkIn && dt < bk.checkOut));
            row.innerHTML += b ? `<td class="cell-booked">${b.name}</td>` : `<td class="text-slate-200">-</td>`;
        });
        table.appendChild(row);
    }
}

// --- THÊM BOOKING (FIX CHỐNG TRÙNG & QUÁ KHỨ) ---
function addBooking() {
    const name = document.getElementById('bk-name').value.trim(), cin = document.getElementById('bk-in').value, cout = document.getElementById('bk-out').value, rid = document.getElementById('bk-room-id').value;
    const now = new Date();
    const todayStr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
    
    if (!name || !cin || !cout) return showToast("Vui lòng nhập đủ tên và ngày!", "error");
    if (cin < todayStr) return showToast("Lỗi: Không thể đặt ngày trong quá khứ!", "error");
    if (cin >= cout) return showToast("Lỗi: Ngày trả phải sau ngày vào!", "error");
    
    // Logic chống trùng: (In1 < Out2 && Out1 > In2)
    const isConflict = bookings.some(b => b.roomId === rid && (cin < b.checkOut && cout > b.checkIn));
    if (isConflict) return showToast(`Lỗi: Phòng ${rid} đã bị trùng lịch!`, "error");

    let p = parseInt(document.getElementById('bk-price').value) || 0;
    if(!p) { let c = new Date(cin); while(c < new Date(cout)) { p += (c.getDay()===5||c.getDay()===6)?1500000:1200000; c.setDate(c.getDate()+1); } }
    
    bookings.push({ name, phone: document.getElementById('bk-phone').value, roomId: rid, checkIn: cin, checkOut: cout, totalPrice: p, id: Date.now() });
    localStorage.setItem('homestay_master_v27', JSON.stringify(bookings));
    showToast(`Đã đặt thành công ${rid}`); switchTab('rooms');
}

// --- CÁC HÀM CÒN LẠI ---
function renderReports() {
    renderWeeklyGrid();
    let rev = 0, sold = 0, count = 0; const mStr = new Date().toISOString().substring(0, 7);
    bookings.filter(b => b.checkIn.startsWith(mStr)).forEach(b => { rev += b.totalPrice; count++; sold += Math.max(1, Math.ceil((new Date(b.checkOut) - new Date(b.checkIn)) / 86400000)); });
    document.getElementById('stat-revenue').innerText = rev.toLocaleString() + 'đ';
    document.getElementById('stat-occupancy').innerText = Math.round((sold/(30*roomsCount))*100) + "%";
    document.getElementById('stat-booking-count').innerText = count;
    const body = document.getElementById('rpt-detail-body'); body.innerHTML = "";
    bookings.forEach(b => {
        const n = Math.max(1, Math.ceil((new Date(b.checkOut) - new Date(b.checkIn)) / 86400000));
        body.innerHTML += `<tr><td class="p-5 font-black">${b.name}</td><td>${b.phone}</td><td class="text-center font-black">${b.roomId}</td><td class="text-center">${b.checkIn}</td><td class="text-center">${b.checkOut}</td><td class="text-center">${n}</td><td class="text-right p-5 font-black">${b.totalPrice.toLocaleString()}đ</td></tr>`;
    });
}
function getMonday(d) { d = new Date(d); let day = d.getDay(); let diff = d.getDate() - day + (day === 0 ? -6 : 1); return new Date(d.setDate(diff)); }
function moveWeeklyGrid(dir) { weeklyOffset += dir; renderWeeklyGrid(); }
function createCard(r, n, c) { return `<div class="room-card ${c} p-5 shadow-lg animate-fade-in"><span class="text-xl font-black text-slate-400">${r}</span><p class="font-black truncate mt-3 text-indigo-800">${n}</p></div>`; }
function switchTab(t) {
    document.querySelectorAll('main > section').forEach(s => s.classList.add('hidden'));
    document.getElementById(`sec-${t}`).classList.remove('hidden');
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('tab-active'));
    document.getElementById(`btn-${t}`).classList.add('tab-active');
    if(t === 'rooms') renderRooms(); if(t === 'reports') renderReports();
}
function showToast(m, t='success') { const c = document.getElementById('toast-container'), toast = document.createElement('div'); toast.className = `p-4 rounded-xl text-white shadow-2xl font-bold bg-${t==='success'?'emerald':'rose'}-500`; toast.innerText = m; c.appendChild(toast); setTimeout(() => toast.remove(), 4000); }
function exportToExcel() { const wb = XLSX.utils.table_to_book(document.getElementById('table-detail-export')); XLSX.writeFile(wb, `Bao_Cao_Homestay.xlsx`); }
function handleAuth() {
    const phone = document.getElementById('auth-phone').value.trim();
    const isRegister = !document.getElementById('register-fields').classList.contains('hidden');
    if (isRegister) {
        const name = document.getElementById('auth-name').value.trim();
        users.push({ phone, name }); localStorage.setItem('homestay_users', JSON.stringify(users));
        showToast("Đăng ký thành công!"); toggleAuthMode();
    } else {
        const user = users.find(u => u.phone === phone);
        if (user) { currentUser = user; localStorage.setItem('homestay_current_user', JSON.stringify(user)); init(); }
        else showToast("SĐT chưa đăng ký!", "error");
    }
}
function toggleAuthMode() { document.getElementById('register-fields').classList.toggle('hidden'); }
function logout() { localStorage.removeItem('homestay_current_user'); location.reload(); }
setInterval(() => { if(document.getElementById('clock')) document.getElementById('clock').innerText = new Date().toLocaleString('vi-VN'); }, 1000);

init();