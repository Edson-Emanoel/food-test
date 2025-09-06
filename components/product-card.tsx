import { StarIcon } from "lucide-react";
import Image from "next/image";

interface ProductCardParam {
  productName: string;
  productImg: string;
  productPrice: string;
  productRestaurant: string;
}

const ProductCard = ({productImg, productName, productPrice, productRestaurant}: ProductCardParam) => {
  return (
    <div className="gap-2 flex flex-col items-center w-[180px] h-[350px] rounded-md bg-popover cursor-pointer transition-transform duration-300 hover:scale-105 hover:z-10 hover:shadow-xl">
      <div className="flex-1 relative h-64 w-full">
        {/* Img Ct. */}
        <Image
          src={productImg}
          alt={productName}
          fill
          className="object-cover rounded-t-md"
        />
      </div>

      <div className="w-full h-20 px-1.5">
        {/* Info Ct. */}
        <div className="w-full h-12 gap-1.5 flex items-center justify-between">
          <h4 className=" text-[14px] font-medium text-gray-300">{productName}</h4>
          <span className="w-20 text-[14.5px] font-[500]">{productPrice}</span>
        </div>

        <div className="w-full gap-1 flex items-center">
          <span className="w-full text-[11.2px] text-gray-400">{productRestaurant}</span>

          <div className="flex items-center">
            <StarIcon size={11} className="fill-yellow-300 text-yellow-300" />
            <StarIcon size={11} className="fill-yellow-300 text-yellow-300" />
            <StarIcon size={11} className="fill-yellow-300 text-yellow-300" />
            <StarIcon size={11} className="fill-yellow-300 text-yellow-300" />
            <StarIcon size={11} className="fill-yellow-300 text-yellow-300" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
