// A short heading above a wrapping row of logos. Each logo is an image from
// the media library, or the logo's name as text when no image is chosen.
//
// `widget` holds this widget's saved fields, defined in ../index.js. Each
// logo's link fields come from lib/link.js and are resolved with
// apos.helper.linkPath().

function LogoMark({ logo, apos }) {
  // `_image` is a relationship, so it arrives as an array of image pieces.
  // apos.image.first() pulls out the attachment, the same two steps as the
  // site logo in views/layout.jsx.
  const attachment = apos.image.first(logo._image);
  if (!attachment) {
    return <span className="logo-row__name">{logo.name}</span>;
  }
  return (
    <img
      className="logo-row__image"
      src={apos.attachment.url(attachment, { size: 'one-third' })}
      width={apos.attachment.getWidth(attachment)}
      height={apos.attachment.getHeight(attachment)}
      alt={logo.name}
      loading="lazy"
    />
  );
}

export default function ({ widget }, { apos, Template }) {
  const logos = widget.logos || [];
  return (
    <section className="widget logo-row-widget">
      {widget.heading && (
        <p className="logo-row__heading">{widget.heading}</p>
      )}
      {logos.length > 0 && (
        <ul className="logo-row__items">
          {logos.map((logo) => {
            const path = apos.helper.linkPath(logo);
            return (
              <li className="logo-row__item">
                {path
                  ? (
                    <Template
                      templateName="link.jsx"
                      label={<LogoMark logo={logo} apos={apos} />}
                      path={path}
                      target={logo.linkTarget}
                      linkClass="logo-row__link"
                    />
                  )
                  : <LogoMark logo={logo} apos={apos} />}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
