import { BlogCommitment } from "@/services/types/blogPageTypes";
import Link from "next/link";

interface IPorpsBlogVideo{
    blogVideoData  ?: BlogCommitment
}

const BlogVideo = ({blogVideoData} : IPorpsBlogVideo) => {

    // console.log(blogVideoData, "------------video")

    return (
        <section className="home-banner-main home-building-sec" id="csr-sec">
            <div className="container_">
                <h3 className="main-heading">
                    {blogVideoData?.heading}
                </h3>
                <div className="home-banner-inner banner-slider">
                    <div className="home-banner-slide">
                        <img src={blogVideoData?.image} alt="" />
                        <div className="banner-slide-content w-[50%]">
                            <h3 className="text-center">{blogVideoData?.title}</h3>
                            <p>
                                {blogVideoData?.description}
                            </p>
                            <div className="home-banner-btn-main items-center justify-center">
                                <Link href="#" className="main-btn">
                                    {blogVideoData?.button}
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="22"
                                        height="22.703"
                                        viewBox="0 0 22 22.703"
                                    >
                                        <g
                                            id="Group_8"
                                            data-name="Group 8"
                                            transform="translate(-840.523 -435)"
                                        >
                                            <g
                                                id="noun-arrow-3134195"
                                                transform="translate(817 435.067)"
                                            >
                                                <path
                                                    id="Path_1"
                                                    data-name="Path 1"
                                                    d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z"
                                                    transform="translate(0 0)"
                                                    fill="#fff"
                                                />
                                            </g>
                                            <g
                                                id="noun-arrow-3134195-2"
                                                data-name="noun-arrow-3134195"
                                                transform="translate(827 435.067)"
                                            >
                                                <path
                                                    id="Path_1-2"
                                                    data-name="Path 1"
                                                    d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z"
                                                    transform="translate(0 0)"
                                                    fill="#fff"
                                                />
                                            </g>
                                        </g>
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default BlogVideo;