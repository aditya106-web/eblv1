// Database Login Terdaftar
const userDB = {
    "260217": "260217",
    "170025": "170025",
    "120154": "120154",
    "260213": "260213",
    "260214": "260214",
    "260216": "260216"
};

let cloudData = JSON.parse(localStorage.getItem('ebol_storage')) || [];

// --- LOGIN SYSTEM ---
function checkLogin() {
    const id = document.getElementById('login-id').value;
    const pass = document.getElementById('login-pass').value;
    const error = document.getElementById('error-msg');

    if (userDB[id] && userDB[id] === pass) {
        document.getElementById('login-container').classList.add('hidden');
        document.getElementById('main-app').classList.remove('hidden');
        renderStorage();
    } else {
        error.innerText = "ID atau Password salah!";
    }
}

function logout() {
    location.reload();
}

// --- CLOUD STORAGE SYSTEM ---
function saveToCloud() {
    const name = document.getElementById('item-name').value;
    const cat = document.getElementById('category').value;
    const aircraft = document.getElementById('aircraft-type').value;
    const frame = document.getElementById('frame-loc').value;
    const stringer = document.getElementById('stringer-loc').value;
    const drawing = document.getElementById('ref-drawing').value;
    const fileInput = document.getElementById('file-upload');

    if (!name || !cat || !aircraft) {
        alert("Harap lengkapi Nama, Kategori, dan Tipe Pesawat!");
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        const newItem = {
            id: Date.now(),
            name,
            category: cat,
            aircraft,
            frame,
            stringer,
            drawing,
            image: e.target.result || 'https://via.placeholder.com/300x200?text=No+Image'
        };

        cloudData.unshift(newItem);
        localStorage.setItem('ebol_storage', JSON.stringify(cloudData));
        renderStorage();
        resetForm();
    };

    if (fileInput.files[0]) {
        reader.readAsDataURL(fileInput.files[0]);
    } else {
        reader.onload({target: {result: ''}});
    }
}

function renderStorage(data = cloudData) {
    const container = document.getElementById('cloud-storage');
    container.innerHTML = '';

    data.forEach(item => {
        const card = document.createElement('div');
        card.className = 'item-folder';
        card.innerHTML = `
            <img src="${item.image}" onclick="openPreview('${item.image}')">
            <div class="info">
                <h4>${item.name}</h4>
                <p><strong>Type:</strong> ${item.aircraft}</p>
                <p><strong>Cat:</strong> ${item.category}</p>
                <p><strong>Frame:</strong> ${item.frame}</p>
                <p><strong>Stringer:</strong> ${item.stringer}</p>
                <p><small>Ref: ${item.drawing}</small></p>
            </div>
        `;
        container.appendChild(card);
    });
}

function applyFilter() {
    const search = document.getElementById('search-filter').value.toLowerCase();
    const aircraft = document.getElementById('filter-aircraft').value;
    const cat = document.getElementById('filter-category').value;

    const filtered = cloudData.filter(item => {
        const matchSearch = item.name.toLowerCase().includes(search) || item.frame.toLowerCase().includes(search);
        const matchAircraft = aircraft === 'all' || item.aircraft === aircraft;
        const matchCat = cat === 'all' || item.category === cat;
        return matchSearch && matchAircraft && matchCat;
    });

    renderStorage(filtered);
}

function openPreview(src) {
    const modal = document.getElementById('image-modal');
    document.getElementById('modal-img').src = src;
    modal.style.display = 'block';
}

function resetForm() {
    document.querySelectorAll('.form-grid input').forEach(i => i.value = '');
    document.querySelectorAll('.form-grid select').forEach(s => s.selectedIndex = 0);
}