// A quote with the name, role and photo of the person who said it. Only the
// quote is required; the caption appears once there is a name or role.
//
// `widget` holds this widget's saved fields, defined in ../index.js.

export default function ({ widget }, { apos }) {
  // `_photo` is a relationship, so it arrives as an array of image pieces.
  // apos.image.first() pulls out the attachment.
  const photo = apos.image.first(widget._photo);
  return (
    <figure className="widget testimonial-widget">
      <blockquote className="testimonial-widget__quote">
        <p>{widget.quote}</p>
      </blockquote>
      {(widget.name || widget.role) && (
        <figcaption className="testimonial-widget__person">
          {photo && (
            <img
              className="testimonial-widget__photo"
              src={apos.attachment.url(photo, { size: 'one-sixth' })}
              width="56"
              height="56"
              alt=""
              loading="lazy"
            />
          )}
          <span>
            {widget.name && (
              <strong className="testimonial-widget__name">{widget.name}</strong>
            )}
            {widget.role && (
              <span className="testimonial-widget__role">{widget.role}</span>
            )}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
