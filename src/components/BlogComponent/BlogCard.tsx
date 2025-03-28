import { Data, Pagination } from "@/services/types/blogPageTypes";
import Link from "next/link";

interface IPropsBlogData {
    blogCardData?: Data[],
}

const BlogCard = ({ blogCardData }: IPropsBlogData) => {

    return (
        <section className="m-20">
            <div className="grid lg:grid-cols-3 xs:grid-cols-1 justify-center gap-10 blogPageGrid">
                {blogCardData?.map((item, index) => {

                    const dateString = item.created_at;
                    const date = new Date(dateString);

                    const formattedDate = `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')
                        }/${date.getFullYear()}`;

                    return (
                        <Link href={`/blog/${item.slug}`} key={index}>
                            <div
                                className="mt-4 group transition-transform duration-300 overflow-hidden hover:shadow-lg"
                            >
                                <img
                                    src={item.thumbnail}
                                    className="h-[300px] object-cover ove transform transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="mt-5 p-4 bg-white rounded-b-md overflow-hidden">
                                    <p className="text-[25px] font-bold lg:min-h-[120px]">{item.title}</p>
                                    <div className="flex justify-between items-center mt-3">
                                        <p className="font-semibold text-[15px]">{item.categoryTitle}</p>
                                        <p className="text-[14px]">{formattedDate}</p>
                                    </div>
                                    <p className="mt-3 text-[14px] line-clamp-3 lg:min-h-[60px]">{item.shortDescription}</p>
                                    <button className="bg-[var(--red-color)] px-4 py-2 text-white font-bold mt-4 rounded border-[1px] border-[--red-color] transition-all duration-500 ease-linear  hover:bg-white hover:border-[--red-color] hover:text-[--red-color]">
                                        View Post
                                    </button>
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </section>
    )
}

export default BlogCard;