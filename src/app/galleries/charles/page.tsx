import type { Metadata } from "next";
import { fullTitle } from "@/lib/title";

export const metadata: Metadata = { title: fullTitle("Charles's Build") };

export default function CharlesGalleryPage() {
  return (
    <>
      <section className="section">
        <div className="container has-text-centered">
          <h1 className="subtitle is-size-2">Charles&apos;s build</h1>
        </div>
      </section>
      <section className="section">
        <div className="container has-text-centered">
          <div className="columns">
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/charles/IMG_20190521_120955261-1000x750-comp.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/charles/IMG_20190521_120955261-1000x750-comp.jpg" className="column" alt="Charles's chassis mockup" />
            </a>
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/charles/IMG_20190415_093500279-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/charles/IMG_20190415_093500279-1000x750.jpg" className="column" alt="Charles's build front-end" />
            </a>
          </div>
          <div className="columns">
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/charles/IMG_20190415_093515237-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/charles/IMG_20190415_093515237-1000x750.jpg" className="column" alt="Charles's build" />
            </a>
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/charles/IMG_20190415_101719976-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/charles/IMG_20190415_101719976-1000x750.jpg" className="column" alt="Charles's build" />
            </a>
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/charles/IMG_20190415_132336045_HDR-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/charles/IMG_20190415_132336045_HDR-1000x750.jpg" className="column" alt="Charles's build handlebar" />
            </a>
          </div>
          <div className="columns center">
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/charles/IMG_20190422_110715131-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/charles/IMG_20190422_110715131-1000x750.jpg" className="column" alt="Charles's build" />
            </a>
          </div>
          <div className="columns">
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/charles/IMG_20190622_135322613-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/charles/IMG_20190622_135322613-1000x750.jpg" className="column" alt="Charles's build" />
            </a>
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/charles/IMG_20190523_122427643-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/charles/IMG_20190523_122427643-1000x750.jpg" className="column" alt="Charle's build" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
