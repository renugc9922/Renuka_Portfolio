function Footer() {
  return (
    <footer className="mt-24 border-t border-line px-6 py-8 md:px-10 lg:px-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-sm text-muted md:flex-row">

        <p>
          © {new Date().getFullYear()} Renuka Chavan
        </p>

        <p className="font-display text-base text-charcoal">
          Made with curiosity <span className="text-blush">♡</span>
        </p>

        <p>
          Full Stack Developer
        </p>

      </div>
    </footer>
  );
}

export default Footer;