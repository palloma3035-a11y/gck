const Footer = () => {
  return (
    <footer className="border-t border-border py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <p className="font-display text-xs tracking-wider">
          © {new Date().getFullYear()} <span className="gradient-gck-text font-bold">Game Center Kusha</span>. All rights reserved.
        </p>
        <p className="text-xs">
          Created by{" "}
          <a href="https://enestahiri.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
            enestahiri.com
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
