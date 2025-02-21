import { RelatedBlogData } from "@/services/types/blogDetailPageType";

interface IPropsBlogAlsoLike {
    blogAlsoLike?: RelatedBlogData[]
}

const BlogAlsoLike = ({ blogAlsoLike }: IPropsBlogAlsoLike) => {

    // console.log(blogAlsoLike, "------------blogLike")

    return (
        <section className="blog-detail-also-like-sec">
            <div className="container_">
                <h4>You May Also Like</h4>
                <div className="gap-20 mt-10 blog-detail-cards-sec">
                    {blogAlsoLike?.map((item, index) => {
                        const dateString = item.created_at;
                        const date = new Date(dateString);

                        const formattedDate = `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')
                            }/${date.getFullYear()}`;
                        return (
                            <div
                                key={index}
                                className="mt-4 transition-all duration-300 bg-white shadow-lg"
                            >
                                <img src={item.thumbnail} className="h-[200px] w-full object-cover" />
                                <div className="mt-5 px-2 pb-2">
                                    <div className="text-[20px] font-bold" dangerouslySetInnerHTML={{ __html: (item.title || '') }} />
                                    <p className="mt-3 text-[14px] text-gray-500" dangerouslySetInnerHTML={{__html : item.shortDescription || ""}} />
                                    <div className="mt-3">
                                        <p className="text-[12px]">{item.author} - {formattedDate}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>

    )
}

export default BlogAlsoLike;