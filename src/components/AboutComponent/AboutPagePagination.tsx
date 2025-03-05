import Link from 'next/link';

type BreadcrumbItem = {
   label ?: string;
   href?: string; 
 };
 
 type BreadcrumbProps = {
   items: BreadcrumbItem[];
 };

const AboutPagePagination: React.FC<BreadcrumbProps> = ({items}) => {
    return (
        <div className="top-pagination">
           <div className="container_">
              <ul>
               {items.map((item, index) =>(
                 <li key={index}>
                  {item.href ? (
                     <Link href={item.href}>{item.label}</Link>
                  ):(
                     <>{item.label}</>
                  )}
                 </li> 
               ))}
              </ul>
           </div>
        </div>
     );
};

export default AboutPagePagination;
