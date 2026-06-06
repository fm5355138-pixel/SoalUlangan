const questions = [
    {
        q: "1. Apa yang bisa dilakukan oleh pemerintah untuk mendukung pelestarian kearifan lokal?",
        options: [
            "Membatasi interaksi masyarakat lokal dengan budaya luar",
            "Memasukkan kearifan lokal ke dalam kurikulum pendidikan dan festival budaya",
            "Menghapus tradisi lama agar masyarakat lebih modern",
            "Menyerahkan seluruh pengelolaan kebudayaan kepada pihak asing",
            "Melarang penggunaan teknologi modern di komunitas adat"
        ],
        correct: 1
    },
    {
        q: "2. Penggunaan media sosial yang bijak dalam masyarakat beragam dapat dilakukan dengan cara...",
        options: [
            "Menyebarkan rumor yang belum jelas kebenarannya",
            "Menghindari interaksi dengan kelompok yang berbeda keyakinan",
            "Menyebarkan konten yang edukatif, menghargai perbedaan, dan menyebarkan toleransi",
            "Memanfaatkan kolom komentar untuk berdebat kusir mengenai isu SARA",
            "Membuat akun palsu untuk mengkritik kebudayaan daerah lain"
        ],
        correct: 2
    },
    {
        q: "3. Apa yang bisa dilakukan sekolah untuk mencegah bullying?",
        options: [
            "Mengabaikan konflik kecil antarsiswa agar selesai dengan sendirinya",
            "Mengeluarkan siswa yang menjadi korban agar suasana kembali tenang",
            "Membuat kampanye anti-perundungan yang jelas dan menyediakan layanan pengaduan yang aman",
            "Menyerahkan seluruh pengawasan karakter hanya kepada orang tua di rumah",
            "Memberikan hukuman fisik yang berat di depan umum tanpa edukasi"
        ],
        correct: 2
    },
    {
        q: "4. Apa yang menjadi perbedaan utama antara diskriminasi dan bullying?",
        options: [
            "Diskriminasi hanya terjadi di sekolah, sedangkan bullying terjadi di tempat kerja",
            "Diskriminasi didasarkan pada prasangka terhadap identitas kelompok tertentu, sedangkan bullying lebih ke penindasan individu secara berulang",
            "Diskriminasi selalu melibatkan kekerasan fisik, sedangkan bullying hanya melibatkan kata-kata",
            "Diskriminasi dilakukan oleh pemerintah, sedangkan bullying hanya dilakukan oleh remaja",
            "Tidak ada perbedaan karena keduanya memiliki makna dan dampak yang persis sama"
        ],
        correct: 1
    },
    {
        q: "5. Makna Bhinneka Tunggal Ika dalam kehidupan berbangsa Indonesia yang majemuk adalah...",
        options: [
            "Menyeragamkan seluruh perbedaan kebudayaan agar menjadi satu ragam saja",
            "Mengutamakan hak kelompok mayoritas di atas kepentingan kelompok minoritas",
            "Meskipun berbeda-beda suku, ras, dan agama, tetap satu kesatuan bangsa Indonesia",
            "Memisahkan wilayah kekuasaan berdasarkan latar belakang suku bangsa",
            "Menganggap kebudayaan sendiri jauh lebih unggul daripada kebudayaan suku lain"
        ],
        correct: 2
    },
    {
        q: "6. Cara pandang bangsa Indonesia tentang diri dan lingkungannya disebut dengan istilah...",
        options: [
            "Ketahanan Nasional",
            "Wawasan Nusantara",
            "Wawasan Kebangsaan",
            "Geopolitik Internasional",
            "Integrasi Nasional"
        ],
        correct: 1
    },
    {
        q: "7. Yang merupakan kekayaan bangsa yang harus dijaga dan dihargai yang dapat saling mendukung untuk membangun kesejahteraan dan kemakmuran bagi seluruh rakyat Indonesia adalah...",
        options: [
            "Ketergantungan yang tinggi terhadap komoditas impor",
            "Keanekaragaman suku, budaya, bahasa, adat istiadat, dan kekayaan alam",
            "Polarisasi politik yang kuat di tengah masyarakat",
            "Konsentrasi pembangunan ekonomi yang hanya berpusat di kota besar",
            "Ketidaksetaraan akses pendidikan di wilayah pelosok"
        ],
        correct: 1
    },
    {
        q: "8. Pembentukan karakter adalah bagian dari menjaga keutuhan ideologi Pancasila dan NKRI melalui bidang...",
        options: [
            "Hukum Internasional",
            "Pertahanan dan Keamanan",
            "Ekonomi Makro",
            "Politik Praktis",
            "Pendidikan dan Kebudayaan"
        ],
        correct: 4
    },
    {
        q: "9. Pentingnya menjaga keutuhan NKRI merupakan tanggung jawab dari...",
        options: [
            "Presiden dan wakil presiden saja",
            "Aparat TNI dan POLRI sebagai penjaga keamanan",
            "Seluruh komponen bangsa dan warga negara Indonesia",
            "Para sejarawan dan akademisi di perguruan tinggi",
            "Tokoh masyarakat dan pemuka agama tertentu"
        ],
        correct: 2
    },
    {
        q: "10. Untuk menjaga dan melindungi kedaulatan rakyat, keutuhan wilayah NKRI dan keselamatan segenap bangsa dari segala bentuk ancaman adalah tujuan dari...",
        options: [
            "Pertahanan Negara",
            "Diplomasi Luar Negeri",
            "Hukum Pidana Nasional",
            "Pembangunan Ekonomi",
            "Reformasi Birokrasi"
        ],
        correct: 0
    },
    {
        q: "11. Segala sesuatu yang memerlukan usaha atau kemampuan khusus untuk diatasi atau diselesaikan adalah istilah dari...",
        options: [
            "Ancaman",
            "Hambatan",
            "Gangguan",
            "Tantangan",
            "Intimidasi"
        ],
        correct: 3
    },
    {
        q: "12. Bentuk tantangan terhadap ideologi Pancasila adalah...",
        options: [
            "Meningkatnya partisipasi warga dalam kegiatan gotong royong",
            "Maraknya paham radikalisme, ekstremisme, dan individualisme",
            "Terjaganya kerukunan antarumat beragama di lingkungan sekolah",
            "Penerapan sistem musyawarah mufakat di lembaga pemerintahan",
            "Meningkatnya kepatuhan masyarakat dalam membayar pajak"
        ],
        correct: 1
    },
    {
        q: "13. Kurangnya pemahaman nilai-nilai Pancasila merupakan ............. terhadap Ideologi Pancasila.",
        options: [
            "Ancaman internal",
            "Ancaman eksternal",
            "Dukungan struktural",
            "Peluang kemajuan",
            "Solusi alternatif"
        ],
        correct: 0
    },
    {
        q: "14. Gangguan terhadap ideologi Pancasila dapat terjadi disebabkan adanya...",
        options: [
            "Sosialisasi nilai-nilai luhur Pancasila sejak dini",
            "Masuknya paham atau ideologi asing yang bertentangan dengan jiwa bangsa",
            "Penegakan hukum yang adil, transparan, dan tidak pandang bulu",
            "Tingginya kesadaran bela negara di kalangan generasi muda",
            "Penguatan kurikulum pendidikan karakter berbasis kearifan lokal"
        ],
        correct: 1
    },
    {
        q: "15. Ancaman terhadap NKRI dapat diklasifikasikan berdasarkan jenisnya adalah...",
        options: [
            "Ancaman murni dan ancaman campuran",
            "Ancaman militer dan ancaman non-militer",
            "Ancaman langsung dan ancaman tidak langsung",
            "Ancaman fisik dan ancaman psikologis",
            "Ancaman dalam negeri dan ancaman luar negeri"
        ],
        correct: 1
    },
    {
        q: "16. Contoh peran serta warga negara dalam menjaga keutuhan NKRI dalam kehidupan berbangsa dan bernegara adalah...",
        options: [
            "Menolak mematuhi rambu lalu lintas sebagai bentuk kebebasan",
            "Menjaga kerukunan, toleransi antarumat beragama, dan ikut serta siskamling",
            "Menyebarkan berita sensitif di media sosial tanpa memikirkan dampaknya",
            "Memprioritaskan kepentingan kelompoknya di atas kepentingan umum",
            "Membeli produk luar negeri secara berlebihan untuk pamer kekayaan"
        ],
        correct: 1
    },
    {
        q: "17. Melindungi segenap bangsa Indonesia dan seluruh tumpah darah Indonesia, memajukan kesejahteraan umum, mencerdaskan kehidupan bangsa dan ikut serta melaksanakan ketertiban dunia yang berdasarkan perdamaian abadi dan keadilan sosial. Pernyataan ini merupakan bagian dari...",
        options: [
            "Sila-sila yang terdapat dalam lambang Garuda Pancasila",
            "Hak asasi manusia yang diatur dalam pasal-pasal UUD 1945",
            "Tujuan Negara Indonesia yang tercantum dalam Pembukaan UUD 1945 alinea IV",
            "Visi misi pembangunan jangka panjang pemerintah daerah",
            "Asas-asas hukum internasional yang diratifikasi Indonesia"
        ],
        correct: 2
    },
    {
        q: "18. Suatu negara yang tersusun tunggal, tidak ada negara dalam negara, kedaulatan sepenuhnya berada di tangan pusat. Bentuk negara seperti ini adalah...",
        options: [
            "Negara Serikat (Federasi)",
            "Negara Kesatuan (Uniter)",
            "Negara Konfederasi",
            "Negara Monarki Absolut",
            "Negara Protektorat"
        ],
        correct: 1
    },
    {
        q: "19. Dalam sistem pemerintahan, kedudukan kepala negara dan kepala pemerintahan diorganisasi dalam satu kekuasaan. Negara ini menerapkan sistem pemerintahan...",
        options: [
            "Parlementer",
            "Presidensial",
            "Monarki Konstitusional",
            "Oligarki",
            "Semiparlementer"
        ],
        correct: 1
    },
    {
        q: "20. Wujud kepedulian yang harus dilakukan warga negara terhadap negaranya adalah...",
        options: [
            "Menuntut seluruh hak dipenuhi tanpa melaksanakan kewajiban",
            "Belajar dengan giat, mematuhi hukum yang berlaku, dan menjaga toleransi",
            "Menentang segala bentuk kebijakan pemerintah secara anarkis",
            "Mengabaikan permasalahan sosial yang terjadi di sekitarnya",
            "Pindah kewarganegaraan saat negara sedang mengalami krisis ekonomi"
        ],
        correct: 1
    }
];

const container = document.getElementById('quiz-container');

// Render Soal
questions.forEach((item, qIndex) => {
    const quizItem = document.createElement('div');
    quizItem.className = 'quiz-item';
    
    const questionEl = document.createElement('div');
    questionEl.className = 'question';
    questionEl.innerText = item.q;
    quizItem.appendChild(questionEl);
    
    const optionsEl = document.createElement('div');
    optionsEl.className = 'options';
    
    item.options.forEach((opt, oIndex) => {
        const label = document.createElement('label');
        label.className = 'option-label';
        label.id = `label-${qIndex}-${oIndex}`;
        
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = `question-${qIndex}`;
        input.value = oIndex;
        
        label.appendChild(input);
        label.appendChild(document.createTextNode(` ${String.fromCharCode(65 + oIndex)}. ${opt}`));
        optionsEl.appendChild(label);
    });
    
    quizItem.appendChild(optionsEl);
    container.appendChild(quizItem);
});

// Cek Jawaban
function checkAnswers() {
    let score = 0;
    
    questions.forEach((item, qIndex) => {
        const selected = document.querySelector(`input[name="question-${qIndex}"]:checked`);
        
        // Reset class
        item.options.forEach((_, oIndex) => {
            document.getElementById(`label-${qIndex}-${oIndex}`).className = 'option-label';
        });
        
        if (selected) {
            const answerIndex = parseInt(selected.value);
            if (answerIndex === item.correct) {
                score++;
                document.getElementById(`label-${qIndex}-${answerIndex}`).classList.add('correct');
            } else {
                document.getElementById(`label-${qIndex}-${answerIndex}`).classList.add('wrong');
                document.getElementById(`label-${qIndex}-${item.correct}`).classList.add('correct');
            }
        } else {
            // Jika tidak dijawab, tetap tunjukkan yang benar
            document.getElementById(`label-${qIndex}-${item.correct}`).classList.add('correct');
        }
    });
    
    const resultEl = document.getElementById('result');
    resultEl.style.display = 'block';
    resultEl.innerText = `Skor Kamu: ${score} / ${questions.length} (${(score/questions.length)*100}%)`;
    resultEl.style.background = score >= 15 ? '#d4edda' : '#f8d7da';
    resultEl.style.color = score >= 15 ? '#155724' : '#721c24';
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}