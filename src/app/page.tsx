import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Home", "/");

export default function HomePage() {
  return (
    <>
      <section className="section">
        <h1 className="container center">
          <img
            src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/misc/trikeworldltd-logo.png"
            style={{ maxWidth: "min(40rem, 100%)" }}
            alt="Trike World Ltd."
          />
        </h1>
      </section>

      <section className="section">
        <div className="container has-text-centered">
          <p className="is-size-5 paragraph">
            You could pay $50,000.00 for a Boss Hoss or a V8 chopper trike.
          </p>
          <p className="is-size-5">But with my help, you can build your own V8 powered trike.</p>
        </div>
      </section>

      <section className="section">
        <div className="container center">
          <img
            src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/home_images/IMG_0101-1200x900-comp.jpg"
            style={{ maxWidth: "min(1100px, 100%)" }}
            alt="JR sitting on his rolling chassis"
          />
        </div>
      </section>

      <section className="section">
        <div className="container has-text-centered">
          <p className="is-size-5 paragraph">
            I have an old school Chevy chassis and a new school Ford chassis ready to go.
          </p>
          <p className="is-size-5">Many options are available.</p>
        </div>
      </section>

      <section className="section">
        <div className="container center">
          <img
            src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/home_images/20180712_111632-1200x675-comp.jpg"
            style={{ maxWidth: "min(1100px, 100%)" }}
            alt="Early trike chassis mockup"
          />
        </div>
      </section>
    </>
  );
}
