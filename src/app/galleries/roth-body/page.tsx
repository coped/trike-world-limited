import type { Metadata } from "next";
import { fullTitle } from "@/lib/title";

export const metadata: Metadata = { title: fullTitle("Roth Body") };

export default function RothBodyGalleryPage() {
  return (
    <>
      <section className="section">
        <div className="container has-text-centered">
          <h1 className="subtitle is-size-2">Roth body</h1>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="columns center">
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/roth_body/IMG_20190421_171638363_scaled.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/roth_body/IMG_20190421_171638363_scaled.jpg" className="column" alt="Side view of Roth body" />
            </a>
          </div>
          <div className="columns">
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/roth_body/IMG_20190421_171632861-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/roth_body/IMG_20190421_171632861-1000x750.jpg" className="column" alt="roth body" />
            </a>
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/roth_body/IMG_20190624_125405883-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/roth_body/IMG_20190624_125405883-1000x750.jpg" className="column" alt="roth body" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
