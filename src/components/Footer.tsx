import FacebookButton from "./FacebookButton";

export default function Footer() {
  return (
    <footer id="footer" className="footer">
      <div className="content">
        <div className="container has-text-centered">
          <img
            src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/misc/trikeworldltd-logo.png"
            alt="Trike World Ltd."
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
