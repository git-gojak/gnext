/**
 * Skrip anti-kedip tema: dijalankan sebelum hidrasi React lewat <script>
 * inline di <head>, supaya tidak ada "kedipan" terang→gelap saat halaman
 * dimuat. Baca preferensi tersimpan di localStorage ("tema"), kalau tidak
 * ada pakai preferensi sistem.
 */
export const skripTema = `
(function () {
  try {
    var tersimpan = localStorage.getItem("tema");
    var gelap =
      tersimpan === "gelap" ||
      (tersimpan !== "terang" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", gelap);
  } catch (e) {}
})();
`;
