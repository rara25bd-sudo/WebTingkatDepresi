// Ganti "label" sesuai isi masing-masing dashboard.
// h = tinggi di layar lebar, m = tinggi di HP, w = lebar (opsional, default 1366)
const data = [
    { label: "Kondisi Psikologis Mahasiswa", path: "TingkatDepresiGenZ/DashboardAnalisisDepresiMahasiswa_", h: 790, m: 1277 },
    { label: "Faktor Sosial Ekonomi", path: "shared/Z4PK8J8J4", w: 1400, h: 927, m: 1327 },
    { label: "Akademik dan Resiliensi", path: "TingkatDepresiGenZ2/Dashboard3", h: 827, m: 1227 },
    { label: "Tekanan Karir dan Pengeluaran", path: "TingkatDepresiGenZ3/Dashboard4", h: 827, m: 727 }
];

const tabs = document.querySelector(".tabs");
const viz = document.getElementById("viz");
const frame = viz.parentElement;
let aktif = 0;

// Di layar lebar, dashboard diperkecil agar pas tanpa scroll ke samping.
function ukur() {
    const d = data[aktif];
    const lebarAsli = d.w || 1366;
    const w = frame.clientWidth, hp = w <= 500;
    const s = hp ? 1 : Math.min(1, w / lebarAsli);
    viz.style.width = hp ? "100%" : lebarAsli + "px";
    viz.style.height = (hp ? d.m : d.h) + "px";
    viz.style.transform = "scale(" + s + ")";
    viz.style.margin = !hp && w > lebarAsli ? "0 auto" : "0";
    frame.style.height = (hp ? d.m : d.h) * s + 2 + "px";
}

function pilih(i) {
    aktif = i;
    [...tabs.children].forEach((b, n) => b.setAttribute("aria-selected", n === i));
    ukur();

    const p = data[i].path;
    const url = p.startsWith("shared/")
        ? "https://public.tableau.com/" + p
        : "https://public.tableau.com/views/" + p;

    viz.src = url + "?:embed=y&:showVizHome=no&:tabs=no&:toolbar=yes&:language=en-US";
    viz.title = data[i].label;
    document.getElementById("open").href = url;
}

data.forEach((d, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.role = "tab";
    b.textContent = d.label;
    b.onclick = () => pilih(i);
    tabs.appendChild(b);
});

addEventListener("resize", ukur);
pilih(0);