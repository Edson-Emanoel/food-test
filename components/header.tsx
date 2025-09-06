import { ShoppingCartIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Header = () => {
    return (
        <div className="h-[120px] flex items-center w-full bg-card px-5 rounded-b-lg">
            <div className="gap-20 flex items-center justify-around w-full">
                <Link href="/">
                    <Image src="https://images.vexels.com/media/users/3/131778/isolated/preview/2f58b79f41ddd2cf40e188c533a7f751-pizza-logotipo-modelo.png" alt="" width={100} height={50} />
                </Link>

                <div className="w-[40%] h-16 rounded-full flex items-center justify-center gap-5">
                    <div className="border-r-2 border-gray-400 pr-5">
                        <h2 className="cursor-pointer hover:text-gray-400 hover:bg-slate-700 p-1.5 rounded-md">Mais vendidos</h2>
                    </div>
                    <div className="border-r-2 border-gray-400 pr-5">
                        <h2 className="cursor-pointer hover:text-gray-400 hover:bg-slate-700 p-1.5 rounded-md">Ofertas especiais</h2>
                    </div>
                    <div className="border-r-2 border-gray-400 pr-5">
                        <h2 className="cursor-pointer hover:text-gray-400 hover:bg-slate-700 p-1.5 rounded-md">Pizza</h2>
                    </div>
                    <div>
                        <h2 className="cursor-pointer hover:text-gray-400 hover:bg-slate-700 p-1.5 rounded-md">Sanduíche</h2>
                    </div>
                </div>

                <div className="w-16 h-12 flex items-center">
                    <ShoppingCartIcon size={25} />

                    <div className="bg-red-400 w-5 h-5 rounded-full flex items-center justify-center relative top-[-6px] right-[9px]">
                        <span className="text-xs font-medium">1</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
 
export default Header;