import type { Metadata } from "next";
import { fullTitle } from "@/lib/title";

export const metadata: Metadata = { title: fullTitle("Contact") };

export default function ContactPage() {
  return (
    <>
      <section className="section">
        <div className="container has-text-centered">
          <h1 className="subtitle is-size-1">Contact</h1>
        </div>
      </section>

      <section className="section">
        <div className="container has-text-centered">
          <p className="is-size-5">Please call for information at:</p>
          <p className="is-size-5">(520) 366-1847</p>
        </div>
      </section>

      <section className="section">
        <div className="container center">
          <img
            src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/contact_images/scan0015-940x601-comp.jpg"
            alt="Dennis back in the day"
          />
        </div>
      </section>
    </>
  );
}
