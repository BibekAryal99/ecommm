import Image from "next/image";
import Link from "next/link";
import SearchBar from "./SearchBar";
import NavIcons from "./NavIcons";
import Menu from "./Menu";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  return (
    <div className="h-20 px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 relative">
      <div className="h-full flex items-center justify-between md:hidden">
        <Link href="/">
          <div className="text-2xl tracking-wide">BIBEK</div>
        </Link>
        <Menu />
      </div>
      <div className="hidden md:flex items-center justify-between gap-8 h-full">
        <div className="w-1/3 xl:w-1/2 flex items-center gap-12">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.png" alt="" width={24} height={24} />
            <div className="text-2xl tracking-wide">Bibek</div>
          </Link>
          <div className="hidden xl:flex gap-4">
            <Link href="/">Homepage</Link>
            <Link href="/products">Shop</Link>
            <Link href="/deals">Deals</Link>
            <Link href="/orders">Orders</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div className="w-2/3 xl:w-1/2 flex items-center justify-between gap-8">
          <SearchBar />
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <NavIcons />
          </div>
        </div>
      </div>
    </div>
  );
};
export default Navbar;
