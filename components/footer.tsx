/**
 * Sitede footer yoktu; telif satırı da bulunmuyordu. Minimal bir alt bar
 * eklendi: telif ve geliştirici kredisi.
 */
export function Footer() {
  return (
    <footer className="bg-[#1d3557] text-white/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs sm:flex-row">
        <p>
          &copy; {new Date().getFullYear()} Ocaklar Nakliyat. Tüm hakları
          saklıdır.
        </p>
        <p>
          Web sitesi{" "}
          <a
            href="https://vektorsoft.com"
            target="_blank"
            rel="noopener"
            className="underline underline-offset-2 transition-colors hover:text-white"
          >
            VektorSoft
          </a>{" "}
          ve{" "}
          <a
            href="https://reliftyazilim.com"
            target="_blank"
            rel="noopener"
            className="underline underline-offset-2 transition-colors hover:text-white"
          >
            Relift Yazılım
          </a>{" "}
          tarafından hazırlandı.
        </p>
      </div>
    </footer>
  )
}
