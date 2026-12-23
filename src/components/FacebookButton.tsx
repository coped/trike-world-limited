import { FACEBOOK_URL } from "@/lib/site";

/** The "Find us on Facebook" button, shown in the footer and on the contact page. */
export default function FacebookButton() {
  return (
    <a href={FACEBOOK_URL}>
      <img
        src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/misc/FindUs-FB-RGB.svg"
        alt="Find us on Facebook"
        className="facebook-footer-logo button is-large"
      />
    </a>
  );
}
