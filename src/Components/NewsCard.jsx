import { FaRegBookmark, FaShareAlt, FaStar, FaEye } from "react-icons/fa";

const NewsCard = ({ news }) => {
  const {
    title,
    author,
    thumbnail_url,
    details,
    rating,
    total_view,
  } = news;

  return (
    <div className="card w-full bg-base-100 shadow-md p-4  rounded-xl">
      {/* Author & top icons */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <h2 className="font-semibold text-sm">{author.name}</h2>
            <p className="text-xs text-gray-500">
              {new Date(author.published_date).toDateString()}
            </p>
          </div>
        </div>
        <div className="flex gap-3 text-xl text-gray-500">
          <FaRegBookmark className="cursor-pointer hover:text-secondary" />
          <FaShareAlt className="cursor-pointer hover:text-secondary" />
        </div>
      </div>

      {/* Title */}
      <h2 className="text-lg md:text-xl font-bold my-2">{title}</h2>

      {/* Thumbnail Image */}
      <figure className="w-full my-3">
        <img
          src={thumbnail_url}
          alt="news"
          className="rounded-lg w-full h-64 object-cover"
        />
      </figure>

      {/* Details */}
      <p className="text-sm text-gray-600 mb-3">
        {details.length > 250 ? details.slice(0, 250) + "..." : details}
        {details.length > 250 && (
          <span className="text-secondary font-semibold cursor-pointer">
            {" "}
            Read More
          </span>
        )}
      </p>

      <hr className="my-3" />

      {/* Rating & views */}
      <div className="flex justify-between items-center">
        {/* Rating */}
        <div className="flex items-center gap-2">
          <FaStar className="text-yellow-500" />
          <span className="font-medium">{rating?.number || 0}</span>
        </div>

        {/* Views */}
        <div className="flex items-center gap-2 text-gray-600">
          <FaEye />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
