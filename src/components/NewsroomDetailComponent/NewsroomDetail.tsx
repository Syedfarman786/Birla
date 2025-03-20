import { PageService } from '@/services/api/endpoints/pageService';
import { BlogDetailData } from '@/services/types/blogDetailPageType';
import { NewsroomNewsDetailData } from '@/services/types/newsroomDetailData';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useState } from 'react';

interface IPropsBewsroomDetail {
    newsroomDescription ?: NewsroomNewsDetailData
}


const NewsroomDetail = ({ newsroomDescription }: IPropsBewsroomDetail) => {


    return (
        <section className="blog-detail-page-main">
            <div className='container_'>
                <div className="">
                    <div>
                        <div className='blog-detail-content' dangerouslySetInnerHTML={{ __html: newsroomDescription || '' }} />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default NewsroomDetail;