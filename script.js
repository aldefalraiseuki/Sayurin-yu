// ===== SHOPPING CART FUNCTIONALITY =====
let cartCount = 0;
const cartCountElement = document.querySelector('.cart-count');

// ===== BUTTON "TAMBAH" FUNCTIONALITY =====
const semuaTombol = document.querySelectorAll(".btn-tambah");

semuaTombol.forEach(function (tombol) {
    tombol.addEventListener("click", function (event) {
        event.preventDefault();
        
        // Increment cart counter
        cartCount++;
        cartCountElement.textContent = cartCount;
        
        // Update button text
        const originalText = tombol.textContent;
        tombol.textContent = "✅ Ditambahkan!";
        tombol.style.backgroundColor = "#10b981";
        
        setTimeout(function() {
            tombol.textContent = originalText;
            tombol.style.backgroundColor = "";
        }, 1500);
    }); 
});

// ===== SEARCH/FILTER FUNCTIONALITY =====
const searchInput = document.getElementById('search-produk');
const produkCards = document.querySelectorAll('.produk-card');

if (searchInput) {
    searchInput.addEventListener('input', function() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        produkCards.forEach(card => {
            const namaProduk = card.getAttribute('data-nama').toLowerCase();
            
            if (namaProduk.includes(searchTerm) || searchTerm === '') {
                card.classList.remove('hidden');
                card.style.animation = 'fadeInUp 0.3s ease-out';
            } else {
                card.classList.add('hidden');
            }
        });
    });
}

// ===== FORM KONTAK FUNCTIONALITY =====
const formKontak = document.getElementById("form-kontak");
const pesanSukses = document.getElementById("pesan-sukses");

if (formKontak) {
    formKontak.addEventListener("submit", function (event) {
        event.preventDefault();
        pesanSukses.style.display = "block";
        pesanSukses.style.animation = "fadeInUp 0.3s ease-out";
        formKontak.reset();
        setTimeout(function() {
            pesanSukses.style.display = "none";
        }, 2000);
    });
}

// ===== SMOOTH SCROLL ANIMATION =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});