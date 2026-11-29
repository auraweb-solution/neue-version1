import { Link } from 'react-router';
import { UserRound } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Logo } from '@/components/Header';
import { LanguageSwitcher } from '@/components/hotel/LanguageSwitcher';
import { useHotelI18n } from '@/contexts/HotelI18nContext';

/** Optional hotel branding: once a company uploaded a logo, it replaces the platform logo. */
export interface HeaderBrand {
  logo: string | null;
  name: string;
  href: string;
  links?: {label: string;href: string;}[];
}

export function PublicHeader({ brand }: {brand?: HeaderBrand;} = {}) {
  const { user } = useAuth();
  const { t } = useHotelI18n();
  const hotelLogo = brand?.logo ?? null;
  return (
    <header data-ev-id="ev_b31ff72430" className="border-b border-border bg-white">
			<div data-ev-id="ev_a5291f4369" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
				{brand && hotelLogo ?
        <Link data-ev-id="ev_fce8bfb3eb" to={brand.href} aria-label={t('{name} – Startseite', { name: brand.name })} className="flex h-full items-center py-2">
						<img data-ev-id="ev_efab85399d" src={hotelLogo} alt={brand.name} className="max-h-11 w-auto max-w-[12rem] object-contain" />
					</Link> :

        <Link data-ev-id="ev_202f2dfa35" to="/" aria-label={t('Zur Startseite')}>
						<Logo />
					</Link>
        }
				<nav data-ev-id="ev_616fd89cc6" aria-label={t('Konto')} className="flex items-center gap-2">
					{brand?.links?.map((l) =>
          <Link data-ev-id="ev_7a6c525eb1" key={l.href} to={l.href} className="inline-flex min-h-10 items-center rounded-md px-2 text-sm font-medium hover:bg-muted sm:px-3">
							{l.label}
						</Link>
          )}
					{!brand &&
          <>
							<Link data-ev-id="ev_1ef40e9fa4" to="/hotels" className="hidden min-h-10 items-center rounded-md px-3 text-sm font-medium hover:bg-muted md:inline-flex">Hotels</Link>
							<Link data-ev-id="ev_acc00e7593" to="/ferienwohnungen" className="hidden min-h-10 items-center rounded-md px-3 text-sm font-medium hover:bg-muted md:inline-flex">Ferienwohnungen</Link>
							<Link data-ev-id="ev_94a50bea98" to="/gasthaeuser" className="hidden min-h-10 items-center rounded-md px-3 text-sm font-medium hover:bg-muted md:inline-flex">Gasthäuser</Link>
							<Link data-ev-id="ev_pm_hdr_link" to="/karte" className="hidden min-h-10 items-center rounded-md px-3 text-sm font-medium hover:bg-muted md:inline-flex">Karte</Link>
						</>
          }
					<LanguageSwitcher />
					{brand &&
          <Link data-ev-id="ev_b8c2e9f2e7" to="/hotels" className="hidden min-h-10 items-center rounded-md px-3 text-sm font-medium hover:bg-muted sm:inline-flex">
							{t('Buchungsportal')}
						</Link>
          }
					<Link data-ev-id="ev_754aa6e1a9"
          to={user ? '/konto' : '/login'}
          className="inline-flex min-h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-white hover:bg-primary/90">
            
						<UserRound className="h-4 w-4" aria-hidden="true" />
						{user ? t('Mein Konto') : t('Anmelden')}
					</Link>
				</nav>
			</div>
		</header>);

}