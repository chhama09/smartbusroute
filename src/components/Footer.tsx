import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Bus } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-background border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center space-x-2 mb-4">
              <Bus className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold text-primary">
                {t('branding')}
              </span>
            </div>
            <p className="text-sm text-muted-foreground text-center md:text-left">
              Real-time public transport tracking across Punjab
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <div className="flex flex-col space-y-2">
              <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {t('nav.home')}
              </Link>
              <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {t('nav.about')}
              </Link>
              <Link to="/help" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {t('nav.help')}
              </Link>
              <Link to="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {t('nav.privacy')}
              </Link>
            </div>
          </div>

          {/* Language & Contact */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-semibold text-foreground mb-4">Language</h3>
            <LanguageSwitcher />
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 SmartTransit Punjab. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;