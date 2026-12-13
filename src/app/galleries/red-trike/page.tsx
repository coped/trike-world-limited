import type { Metadata } from "next";
import { fullTitle } from "@/lib/title";

export const metadata: Metadata = { title: fullTitle("Red Trike") };

export default function RedTrikeGalleryPage() {
  return (
    <>
      <section className="section">
        <div className="container has-text-centered">
          <h1 className="subtitle is-size-2">Red trike</h1>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="columns">
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/red_trike/IMG_20190414_145539039-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/red_trike/IMG_20190414_145539039-1000x750.jpg" className="column" alt="red trike" />
            </a>
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/red_trike/IMG_20190414_151423045-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/red_trike/IMG_20190414_151423045-1000x750.jpg" className="column" alt="Dennis and the red trike" />
            </a>
          </div>
          <div className="columns center">
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/red_trike/20180515_094812_scaled.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/red_trike/20180515_094812_scaled.jpg" className="column" alt="Red trike" />
            </a>
          </div>
          <div className="columns">
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/red_trike/IMG_20190414_151412420-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/red_trike/IMG_20190414_151412420-1000x750.jpg" className="column" alt="Dennis and the red trike" />
            </a>
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/red_trike/IMG_20190414_145549454-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/red_trike/IMG_20190414_145549454-1000x750.jpg" className="column" alt="red trike" />
            </a>
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/red_trike/IMG_20190421_171439870-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/red_trike/IMG_20190421_171439870-1000x750.jpg" className="column" alt="red trike" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
