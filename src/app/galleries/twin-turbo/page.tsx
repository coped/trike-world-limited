import type { Metadata } from "next";
import { fullTitle } from "@/lib/title";

export const metadata: Metadata = { title: fullTitle("Twin Turbo") };

export default function TwinTurboGalleryPage() {
  return (
    <>
      <section className="section">
        <div className="container has-text-centered">
          <h1 className="subtitle is-size-2">Twin turbo</h1>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="columns">
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/twin_turbo/101_1391-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/twin_turbo/101_1391-1000x750.jpg" className="column" alt="Twin turbo build" />
            </a>
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/twin_turbo/IMG_20190422_090911336-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/twin_turbo/IMG_20190422_090911336-1000x750.jpg" className="column" alt="twin turbo" />
            </a>
          </div>
          <div className="columns center">
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/twin_turbo/IMG_20190422_090906456-1000x1333.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/twin_turbo/IMG_20190422_090906456-1000x1333.jpg" className="column" alt="twin turbo" />
            </a>
          </div>
          <div className="columns">
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/twin_turbo/IMG_20190604_192810511-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/twin_turbo/IMG_20190604_192810511-1000x750.jpg" className="column" alt="twin turbo" />
            </a>
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/twin_turbo/IMG_20190624_125236169-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/twin_turbo/IMG_20190624_125236169-1000x750.jpg" className="column" alt="twin turbo" />
            </a>
          </div>
          <div className="columns">
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/twin_turbo/IMG_20190421_172249151-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/twin_turbo/IMG_20190421_172249151-1000x750.jpg" className="column" alt="twin turbo" />
            </a>
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/twin_turbo/IMG_20190422_090611608-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/twin_turbo/IMG_20190422_090611608-1000x750.jpg" className="column" alt="twin turbo" />
            </a>
            <a href="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/twin_turbo/IMG_20190422_090625367-1000x750.jpg">
              <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/twin_turbo/IMG_20190422_090625367-1000x750.jpg" className="column" alt="twin turbo" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
