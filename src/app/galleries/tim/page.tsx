import type { Metadata } from "next";
import { fullTitle } from "@/lib/title";

export const metadata: Metadata = { title: fullTitle("Tim's Build") };

export default function TimGalleryPage() {
  return (
    <>
      <section className="section">
        <div className="container has-text-centered">
          <h1 className="subtitle is-size-2">Tim&apos;s build</h1>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="columns">
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/tim/IMG_20190713_143707371_HDR_scaled.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/tim/IMG_20190713_143707371_HDR_scaled.jpg" className="column" alt="Rear view of Tim's build" />
            </a>
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/tim/IMG_20190421_172042460-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/tim/IMG_20190421_172042460-1000x750.jpg" className="column" alt="Tim's build sketch" />
            </a>
          </div>
          <div className="columns center">
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/tim/IMG_20190701_182413906-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/tim/IMG_20190701_182413906-1000x750.jpg" className="column" alt="Tim's build" />
            </a>
          </div>
          <div className="columns">
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/tim/IMG_20190604_140842772-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/tim/IMG_20190604_140842772-1000x750.jpg" className="column" alt="Tim's build" />
            </a>
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/tim/IMG_20190606_164401900-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/tim/IMG_20190606_164401900-1000x750.jpg" className="column" alt="Tim's build" />
            </a>
          </div>
          <div className="columns">
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/tim/IMG_20190603_161935919_HDR-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/tim/IMG_20190603_161935919_HDR-1000x750.jpg" className="column" alt="Tim's build" />
            </a>
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/tim/IMG_20190604_091819935_HDR-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/tim/IMG_20190604_091819935_HDR-1000x750.jpg" className="column" alt="Tim's build" />
            </a>
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/tim/IMG_20190721_102524912-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/tim/IMG_20190721_102524912-1000x750.jpg" className="column" alt="Tim's build" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
