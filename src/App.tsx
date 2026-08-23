import { useState, useEffect } from "react";
import fachada from "@/imports/fachada.png";
import logoEmblema from "@/imports/ChatGPT_Image_23_de_ago._de_2026__00_09_01.png";
import corteRiscoV from "@/imports/corte-risco-v.png";
import descoloracao from "@/imports/descoloracao.png";
import barba from "@/imports/barba.png";
import barbeiroCortando from "@/imports/barbeiro-cortando.png";
import corteBarberPole from "@/imports/corte-barber-pole.png";

const WHATSAPP_URL = "https://wa.me/5562992916127?text=Olá!%20Gostaria%20de%20agendar%20um%20horário%20na%20Zaine%20Barbearia.";

const ScissorDivider = () => (
  <div className="flex items-center gap-4 my-2">
    <div className="flex-1 h-px bg-[#2e2a24]" />
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-[#C9A227] opacity-80">
      <path d="M6 9C7.657 9 9 7.657 9 6C9 4.343 7.657 3 6 3C4.343 3 3 4.343 3 6C3 7.657 4.343 9 6 9Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6 21C7.657 21 9 19.657 9 18C9 16.343 7.657 15 6 15C4.343 15 3 16.343 3 18C3 19.657 4.343 21 6 21Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 6L20 18M9 18L20 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
    <div className="flex-1 h-px bg-[#2e2a24]" />
  </div>
);

const StarRating = ({ count = 5 }: { count?: number }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#C9A227">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ))}
  </div>
);

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#131110] text-[#ECE5D8] font-['Inter']">

      {/* NAV */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-[#0e0d0b]/95 backdrop-blur-sm border-b border-[#2e2a24]" : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logoEmblema} alt="Zaine Barbearia logo" className="w-11 h-11 object-contain" />
            <div className="leading-none">
              <div className="font-['Bebas_Neue'] text-[28px] leading-[1] tracking-[0.15em] text-[#C9A227]">ZAINE</div>
              <div className="text-[8px] tracking-[0.4em] text-[#ECE5D8]/50 uppercase">BARBEARIA</div>
            </div>
          </div>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-7 text-sm tracking-wide text-[#9a9085]">
            {["Serviços", "Galeria", "Avaliações", "Localização"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")}`}
                className="hover:text-[#C9A227] transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 bg-[#C9A227] hover:bg-[#E4C55C] text-[#131110] font-semibold text-sm px-4 py-2 transition-colors duration-200"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Agendar no WhatsApp
          </a>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-[#ECE5D8] p-1"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-[#0e0d0b] border-t border-[#2e2a24] px-4 py-4 flex flex-col gap-4">
            {["Serviços", "Galeria", "Avaliações", "Localização"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")}`}
                onClick={() => setMenuOpen(false)}
                className="text-[#9a9085] hover:text-[#C9A227] transition-colors text-sm tracking-wide"
              >
                {item}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#C9A227] text-[#131110] font-semibold text-sm px-4 py-3 mt-2"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Agendar no WhatsApp
            </a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={fachada}
            alt="Fachada da Zaine Barbearia"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#131110]/80 via-[#131110]/65 to-[#131110]" />
          <div className="absolute inset-0 bg-[#131110]/30" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-24 pb-16">
          {/* Logo grande no hero */}
          <img
            src={logoEmblema}
            alt="Zaine Barbearia"
            className="w-32 h-32 md:w-40 md:h-40 object-contain mx-auto mb-2 drop-shadow-2xl"
          />

          {/* Nome principal com destaque total */}
          <div className="mb-2">
            <div className="font-['Bebas_Neue'] text-[clamp(60px,16vw,148px)] leading-[0.85] tracking-[0.08em] text-[#C9A227] drop-shadow-lg">
              ZAINE
            </div>
            <div
              className="font-['Bebas_Neue'] text-[clamp(22px,6vw,52px)] leading-none tracking-[0.55em] text-[#ECE5D8]/80"
              style={{ letterSpacing: "0.5em" }}
            >
              BARBEARIA
            </div>
          </div>

          {/* Divisor dourado */}
          <div className="flex items-center justify-center gap-4 my-6 max-w-xs mx-auto">
            <div className="flex-1 h-px bg-[#C9A227]/40" />
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#C9A227" opacity="0.7">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <div className="flex-1 h-px bg-[#C9A227]/40" />
          </div>

          <div className="inline-flex items-center gap-2 bg-[#1c1916]/80 border border-[#2e2a24] px-4 py-2 mb-6 text-xs tracking-widest text-[#9a9085] uppercase backdrop-blur-sm">
            <div className="w-1.5 h-1.5 bg-[#C9A227] rounded-full" />
            Vila Redenção · Goiânia — GO
          </div>

          <h1 className="font-['Bebas_Neue'] text-[clamp(36px,8vw,72px)] leading-[1] tracking-wider text-[#ECE5D8] mb-4">
            CORTE COM <span className="text-[#C9A227]">ATITUDE</span>
          </h1>

          <p className="text-[#9a9085] text-base md:text-lg max-w-md mx-auto mb-8 leading-relaxed">
            Barbearia urbana de rua com profissionais dedicados. Corte, barba e estilo com a nossa assinatura.
          </p>

          {/* Rating badge */}
          <div className="inline-flex items-center gap-3 bg-[#1c1916]/80 border border-[#2e2a24] px-5 py-3 mb-10 backdrop-blur-sm">
            <StarRating count={5} />
            <span className="text-[#ECE5D8] font-semibold text-sm">4,8</span>
            <span className="text-[#2e2a24]">|</span>
            <span className="text-[#9a9085] text-sm">85 avaliações no Google</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#C9A227] hover:bg-[#E4C55C] text-[#131110] font-bold text-sm px-8 py-4 tracking-wider uppercase transition-all duration-200 hover:scale-[1.02]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Agendar Horário
            </a>
            <a
              href="#servicos"
              className="flex items-center justify-center gap-2 border border-[#C9A227]/50 hover:border-[#C9A227] text-[#C9A227] font-semibold text-sm px-8 py-4 tracking-wider uppercase transition-all duration-200"
            >
              Ver Serviços
            </a>
          </div>
        </div>

        {/* scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#9a9085] text-xs tracking-widest uppercase animate-bounce">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </section>

      {/* BADGES STRIP */}
      <section className="bg-[#8E2A21] py-4 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { icon: "🗓️", text: "Marcar horário recomendado" },
              { icon: "💳", text: "Cartão crédito e débito" },
              { icon: "📱", text: "Pagamento por NFC" },
              { icon: "👦", text: "Ambiente para crianças" },
            ].map(({ icon, text }) => (
              <div key={text} className="flex items-center justify-center gap-2 text-[#ECE5D8]">
                <span className="text-base">{icon}</span>
                <span className="text-xs font-medium tracking-wide">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section id="servicos" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#C9A227] text-xs tracking-[0.3em] uppercase mb-3">O que oferecemos</p>
            <h2 className="font-['Bebas_Neue'] text-[clamp(42px,8vw,72px)] tracking-wider text-[#ECE5D8]">SERVIÇOS</h2>
            <ScissorDivider />
          </div>

          <div className="space-y-0 border border-[#2e2a24]">
            {[
              {
                name: "Corte Masculino",
                desc: "Corte clássico ou moderno com acabamento profissional na navalha.",
                price: "R$ 35",
              },
              {
                name: "Barba",
                desc: "Aparagem, modelagem e hidratação para uma barba impecável.",
                price: "R$ 25",
              },
              {
                name: "Combo Corte + Barba",
                desc: "O melhor custo-benefício — corte completo com barba inclusa.",
                price: "R$ 55",
              },
              {
                name: "Coloração / Descoloração",
                desc: "Platinado, mechas, luzes e coloração completa com produtos de qualidade.",
                price: "R$ 80",
              },
              {
                name: "Sobrancelha",
                desc: "Design e alinhamento de sobrancelha para finalizar o visual.",
                price: "R$ 15",
              },
            ].map((service, i) => (
              <div
                key={service.name}
                className={`flex items-start justify-between gap-4 px-6 py-5 transition-colors duration-200 hover:bg-[#1c1916] ${
                  i < 4 ? "border-b border-[#2e2a24]" : ""
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 mt-0.5 flex-shrink-0 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-[#C9A227] rounded-full" />
                  </div>
                  <div>
                    <div className="font-['Bebas_Neue'] text-xl tracking-wider text-[#ECE5D8]">{service.name}</div>
                    <div className="text-[#9a9085] text-sm mt-0.5 leading-snug">{service.desc}</div>
                  </div>
                </div>
                <div className="font-['Bebas_Neue'] text-2xl text-[#C9A227] tracking-wider whitespace-nowrap mt-0.5">
                  {service.price}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#C9A227]/60 hover:border-[#C9A227] hover:bg-[#C9A227]/5 text-[#C9A227] text-sm font-semibold px-8 py-3 tracking-wider uppercase transition-all duration-200"
            >
              Agendar agora
            </a>
          </div>
        </div>
      </section>

      {/* GALERIA */}
      <section id="galeria" className="py-20 px-4 bg-[#0e0d0b]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#C9A227] text-xs tracking-[0.3em] uppercase mb-3">Nosso trabalho</p>
            <h2 className="font-['Bebas_Neue'] text-[clamp(42px,8vw,72px)] tracking-wider text-[#ECE5D8]">GALERIA</h2>
            <ScissorDivider />
          </div>

          {/* Asymmetric grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {/* Large left - barbeiro cortando */}
            <div className="col-span-2 md:col-span-1 md:row-span-2 relative overflow-hidden group bg-[#1c1916]">
              <img
                src={barbeiroCortando}
                alt="Barbeiro realizando corte no cliente"
                className="w-full h-64 md:h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Top right pair */}
            <div className="relative overflow-hidden group bg-[#1c1916]">
              <img
                src={corteRiscoV}
                alt="Corte masculino com risco em V na nuca"
                className="w-full h-48 md:h-56 object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="relative overflow-hidden group bg-[#1c1916]">
              <img
                src={barba}
                alt="Resultado de corte e barba modelada"
                className="w-full h-48 md:h-56 object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Bottom right pair */}
            <div className="relative overflow-hidden group bg-[#1c1916]">
              <img
                src={descoloracao}
                alt="Descoloração platinada completa"
                className="w-full h-48 md:h-56 object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="relative overflow-hidden group bg-[#1c1916]">
              <img
                src={corteBarberPole}
                alt="Corte com design geométrico ao lado do barber pole"
                className="w-full h-48 md:h-56 object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* AVALIAÇÕES */}
      <section id="avaliacoes" className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#C9A227] text-xs tracking-[0.3em] uppercase mb-3">O que falam de nós</p>
            <h2 className="font-['Bebas_Neue'] text-[clamp(42px,8vw,72px)] tracking-wider text-[#ECE5D8]">AVALIAÇÕES</h2>
            <ScissorDivider />
          </div>

          {/* Rating summary */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 bg-[#1c1916] border border-[#2e2a24] px-8 py-6 max-w-sm mx-auto text-center">
            <div>
              <div className="font-['Bebas_Neue'] text-6xl text-[#C9A227] leading-none">4,8</div>
              <StarRating count={5} />
              <div className="text-[#9a9085] text-xs mt-1">85 avaliações no Google</div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                name: "Lucas M.",
                text: "Equipe incrível, todos talentosos e super atenciosos. Saí mais do que satisfeito com o resultado.",
              },
              {
                name: "Rafael S.",
                text: "Uma das melhores barbearias com bons profissionais. Atendimento excepcional e resultado impecável.",
              },
              {
                name: "Carlos A.",
                text: "Uma barbearia muito boa com pessoas dedicadas ao trabalho. Recomendo a todos sem hesitar.",
              },
            ].map((review) => (
              <div key={review.name} className="bg-[#1c1916] border border-[#2e2a24] p-6 flex flex-col gap-4">
                <StarRating count={5} />
                <p className="text-[#ECE5D8] text-sm leading-relaxed flex-1">"{review.text}"</p>
                <div className="text-[#9a9085] text-xs font-semibold tracking-wide border-t border-[#2e2a24] pt-3">
                  — {review.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCALIZAÇÃO */}
      <section id="localizacao" className="py-20 px-4 bg-[#0e0d0b] border-t border-[#2e2a24]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#C9A227] text-xs tracking-[0.3em] uppercase mb-3">Onde estamos</p>
            <h2 className="font-['Bebas_Neue'] text-[clamp(42px,8vw,72px)] tracking-wider text-[#ECE5D8]">LOCALIZAÇÃO</h2>
            <ScissorDivider />
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Horários */}
            <div className="bg-[#1c1916] border border-[#2e2a24] p-8">
              <h3 className="font-['Bebas_Neue'] text-2xl tracking-wider text-[#C9A227] mb-6">HORÁRIOS</h3>
              <div className="space-y-3">
                {[
                  { day: "Segunda a Sexta", hours: "09:00 – 20:00" },
                  { day: "Sábado", hours: "09:00 – 21:00", highlight: true },
                  { day: "Domingo", hours: "Fechado", closed: true },
                ].map(({ day, hours, highlight, closed }) => (
                  <div key={day} className="flex items-center justify-between py-2 border-b border-[#2e2a24] last:border-0">
                    <span className="text-[#9a9085] text-sm">{day}</span>
                    <span
                      className={`text-sm font-semibold ${
                        closed ? "text-[#8E2A21]" : highlight ? "text-[#C9A227]" : "text-[#ECE5D8]"
                      }`}
                    >
                      {hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Endereço */}
            <div className="space-y-6">
              <div className="bg-[#1c1916] border border-[#2e2a24] p-8">
                <h3 className="font-['Bebas_Neue'] text-2xl tracking-wider text-[#C9A227] mb-4">ENDEREÇO</h3>
                <p className="text-[#ECE5D8] text-sm leading-relaxed mb-2">
                  Alameda Emílio Póvoa, Qd. 74 – Lt. 199
                </p>
                <p className="text-[#9a9085] text-sm mb-1">Vila Redenção, Goiânia – GO</p>
                <p className="text-[#9a9085] text-sm mb-6">CEP 74850-260</p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://maps.google.com/?q=Alameda+Emilio+Povoa+Qd.74+Lt.199+Vila+Redencao+Goiania+GO"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-[#C9A227] hover:bg-[#E4C55C] text-[#131110] font-bold text-xs py-3 px-4 tracking-wider uppercase transition-colors duration-200"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                    Abrir no Maps
                  </a>
                  <a
                    href="tel:+5562992916127"
                    className="flex-1 flex items-center justify-center gap-2 border border-[#2e2a24] hover:border-[#C9A227]/50 text-[#9a9085] hover:text-[#ECE5D8] font-semibold text-xs py-3 px-4 tracking-wider uppercase transition-all duration-200"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                    </svg>
                    (62) 99291-6127
                  </a>
                </div>
              </div>

              <div className="border border-[#2e2a24] overflow-hidden h-40">
                <iframe
                  title="Localização Zaine Barbearia"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3821.3!2d-49.3!3d-16.72!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAlameda+Emilio+Povoa%2C+Vila+Redencao%2C+Goiania!5e0!3m2!1spt-BR!2sbr!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "grayscale(100%) invert(90%) contrast(90%)" }}
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0a0908] border-t border-[#2e2a24] py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img src={logoEmblema} alt="Zaine Barbearia logo" className="w-12 h-12 object-contain" />
              <div className="leading-none">
                <div className="font-['Bebas_Neue'] text-[28px] leading-[1] tracking-[0.15em] text-[#C9A227]">ZAINE</div>
                <div className="text-[8px] tracking-[0.4em] text-[#ECE5D8]/40 uppercase">BARBEARIA</div>
              </div>
            </div>

            <div className="text-center md:text-left">
              <p className="text-[#9a9085] text-xs leading-relaxed">
                Alameda Emílio Póvoa, Qd. 74 – Lt. 199, Vila Redenção<br />
                Goiânia – GO · CEP 74850-260
              </p>
            </div>

            <div className="flex items-center gap-2 text-[#9a9085] text-xs">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
              (62) 99291-6127
            </div>
          </div>

          <div className="border-t border-[#2e2a24] mt-8 pt-6 text-center text-[#3a3530] text-[10px] tracking-widest uppercase">
            © 2024 Zaine Barbearia · Vila Redenção · Goiânia
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-sm px-5 py-3 shadow-lg shadow-black/40 transition-all duration-200 hover:scale-105 group"
        title="Agendar pelo WhatsApp"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="flex-shrink-0">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        <span className="hidden sm:inline">Agendar agora</span>
      </a>

    </div>
  );
}
