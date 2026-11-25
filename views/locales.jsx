// Locale switcher used by the global layout in both desktop and mobile nav.
// `localizations` is an array provided by Apostrophe i18n; each entry carries a
// `flag` country code assigned in modules/@apostrophecms/i18n/index.js.
// `flags` comes from the `localeFlags` global setting. When it is false the
// toggle shows a globe icon and the list shows language names only, since a
// flag names a country rather than a language.
//
// Imported as a component rather than rendered through <Template>, so `apos`
// arrives as a prop — an imported component gets no helper object of its own.

// Flags are served from modules/asset/public/flags/ rather than a third-party
// image service: no external requests, no visitor IPs leaving the site, and
// nothing to break under a Content-Security-Policy. They are square to suit
// the circular 24px crop in _locales.scss.
function flagUrl(apos, flag) {
  return apos.asset.url(`/modules/asset/flags/${String(flag).toLowerCase()}.svg`);
}

const ChevronDown = () => (
  <svg
    className="locales__toggler__chevron"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const Check = () => (
  <svg
    className="locales__toggler__check"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const Globe = () => (
  <svg
    className="locales__toggler__globe"
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
    <path d="M2 12h20" />
  </svg>
);

// The layout renders this twice (desktop and mobile nav), so `id` keeps the
// list's id, and the toggle's aria-controls, unique on the page.
export default function Locales({
  localizations = [], apos, flags = true, id = 'locales-list'
}) {
  const current = localizations.find((l) => l.current);
  return (
    <div className="locales" data-locales>
      <button
        className="locales__toggler"
        data-locales-toggle
        aria-expanded="false"
        aria-controls={id}
      >
        {current && (
          <span className="locales__toggler__text">
            {flags
              ? (
                <span
                  className="locales__toggler__flag"
                  style={`background-image: url(${flagUrl(apos, current.flag)})`}
                />
              )
              : <Globe />}
            <span className="locales__toggler__active-label">
              {current.label}
            </span>
            <ChevronDown />
          </span>
        )}
      </button>
      <ul id={id} className="locales__list" data-locales-list hidden>
        {localizations.map((localization) => localization._url && (
          <li
            className={`locales__item ${localization.current ? 'current' : ''}`}
          >
            <a href={localization._url}>
              {flags
                ? (
                  <span
                    className="locales__toggler__flag"
                    style={`background-image: url(${flagUrl(apos, localization.flag)})`}
                  >
                    {localization.current && <Check />}
                  </span>
                )
                : (
                  <span className="locales__toggler__check-slot">
                    {localization.current && <Check />}
                  </span>
                )}
              {localization.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
