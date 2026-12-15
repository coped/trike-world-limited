import FacebookButton from "./FacebookButton";

export default function Footer() {
  return (
    <footer id="footer" className="footer">
      <div className="content">
        <div className="container has-text-centered">
          {/* eslint-disable-next-line jsx-a11y/alt-text -- no alt text, as on the Rails site */}
          <img
            src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/misc/trikeworldltd-logo.png"
            className="footer-logo has-text-centered"
          />
          <div className="column has-text-centered">
            <FacebookButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
