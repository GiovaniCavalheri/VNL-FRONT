const Footer = () => {
  return (
    <footer
      className="w-full px-6 md:px-16 pt-16 pb-8 mt-20"
      style={{
        borderTop: "1px solid rgba(201,169,110,0.2)",
        background: "rgba(8,12,22,0.9)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div className="col-span-2 md:col-span-1">
            <p
              className="text-xs tracking-widest uppercase mb-4"
              style={{ color: "#c9a96e", letterSpacing: "0.3em" }}
            >
              ✦ VN Style
            </p>
            <p
              className="text-xs mb-6"
              style={{ color: "rgba(245,240,232,0.4)", lineHeight: 1.9 }}
            >
              Moda exclusiva para o público moderno que valoriza elegância e
              sofisticação em cada detalhe.
            </p>
            <div className="flex gap-4">
              {["Instagram"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-xs tracking-widest transition-opacity hover:opacity-70"
                  style={{ color: "#c9a96e" }}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4
              className="text-xs tracking-widest uppercase mb-5"
              style={{ color: "#c9a96e", letterSpacing: "0.2em" }}
            >
              Compras
            </h4>
            <ul className="flex flex-col gap-3">
              {["Produtos", "Novidades", "Promoções", "Lookbook"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs transition-opacity hover:opacity-70"
                      style={{ color: "rgba(245,240,232,0.5)" }}
                    >
                      {link}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div>
            <h4
              className="text-xs tracking-widest uppercase mb-5"
              style={{ color: "#c9a96e", letterSpacing: "0.2em" }}
            >
              Suporte
            </h4>
            <ul className="flex flex-col gap-3">
              {["FAQ", "Central de Atendimento"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs transition-opacity hover:opacity-70"
                      style={{ color: "rgba(245,240,232,0.5)" }}
                    >
                      {link}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div>
            <h4
              className="text-xs tracking-widest uppercase mb-5"
              style={{ color: "#c9a96e", letterSpacing: "0.2em" }}
            >
              Empresa
            </h4>
            <ul className="flex flex-col gap-3">
              {["Sobre Nós", "Contato"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs transition-opacity hover:opacity-70"
                      style={{ color: "rgba(245,240,232,0.5)" }}
                    >
                      {link}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>

        <div
          className="w-full h-px mb-8"
          style={{ background: "rgba(201,169,110,0.1)" }}
        />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-xs text-center md:text-left"
            style={{ color: "rgba(245,240,232,0.25)" }}
          >
            © 2026 VN Style. Todos os direitos reservados.
          </p>

          <p
            className="text-xs text-center"
            style={{ color: "rgba(245,240,232,0.25)" }}
          >
            Desenvolvido com <span style={{ color: "#c9a96e" }}>♥</span> por{" "}
            <span
              className="tracking-widest uppercase"
              style={{ color: "#c9a96e", letterSpacing: "0.1em" }}
            >
              Dev · Cavalheri
            </span>
          </p>

          <div className="flex gap-6">
            {["Privacidade", "Termos de Uso", "Cookies"].map((t) => (
              <a
                key={t}
                href="#"
                className="text-xs transition-opacity hover:opacity-60"
                style={{ color: "rgba(245,240,232,0.25)" }}
              >
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
