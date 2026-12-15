/** The "Find us on Facebook" button, shown in the footer and on the contact page. */
export default function FacebookButton() {
  return (
    <a href="https://www.facebook.com/v8trikechoppers">
      {/* eslint-disable-next-line jsx-a11y/alt-text -- no alt text, as on the Rails site */}
      <img
        src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/misc/FindUs-FB-RGB.svg"
        className="facebook-footer-logo button is-large"
      />
    </a>
  );
}
