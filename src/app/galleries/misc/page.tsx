import type { Metadata } from "next";
import { fullTitle } from "@/lib/title";

export const metadata: Metadata = { title: fullTitle("Miscellaneous") };

export default function MiscGalleryPage() {
  return (
    <>
      <section className="section">
        <div className="container has-text-centered">
          <h1 className="subtitle is-size-2">Miscellaneous</h1>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="columns center">
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/misc/20180724_184420_scaled_4:3.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/misc/20180724_184420_scaled_4%3A3.jpg" className="column" alt="Welding a rolling chassis" />
            </a>
          </div>
          <div className="columns">
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/misc/IMG_20190624_125331458-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/misc/IMG_20190624_125331458-1000x750.jpg" className="column" alt="workshop" />
            </a>
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/misc/IMG_20190624_125433966-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/misc/IMG_20190624_125433966-1000x750.jpg" className="column" alt="hot rod body" />
            </a>
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/misc/IMG_20190704_155011968-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/misc/IMG_20190704_155011968-1000x750.jpg" className="column" alt="orange trike" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
