"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useUser, SignInButton, UserButton } from "@clerk/nextjs";
import { useCartStore } from "@/hooks/useCartStore";
import { useWishlistStore } from "@/hooks/useWishlistStore";
import CartModal from "./CartModal";
import WishlistModal from "./WishlistModal";
import { Heart } from "lucide-react";

const NavIcons = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();
  const { isSignedIn } = useUser();
  
  const { items, getTotalItems } = useCartStore();
  const totalItems = getTotalItems();
  const { getWishlistCount } = useWishlistStore();
  const wishlistCount = getWishlistCount();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="flex items-center gap-4 xl:gap-6 relative">
      {/* Profile/Authentication */}
      <div className="flex items-center">
        {isSignedIn ? (
          <UserButton 
            appearance={{
              elements: {
                avatarBox: "w-6 h-6"
              }
            }}
          />
        ) : (
          <SignInButton mode="modal">
            <Image
              src="/profile.png"
              alt="Sign In"
              width={22}
              height={22}
              className="cursor-pointer"
            />
          </SignInButton>
        )}
      </div>

      {/* Wishlist */}
      <div
        className="relative cursor-pointer"
        onClick={() => setIsWishlistOpen((prev) => !prev)}
      >
        <Heart className="w-6 h-6 text-gray-600 hover:text-red-500 transition-colors" />
        {isMounted && wishlistCount > 0 && (
          <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center">
            {wishlistCount}
          </span>
        )}
      </div>

      {/* Notifications */}
      <Image
        src="/notification.png"
        alt="Notifications"
        width={22}
        height={22}
        className="cursor-pointer"
      />

      {/* Cart */}
      <div
        className="relative cursor-pointer"
        onClick={() => setIsCartOpen((prev) => !prev)}
      >
        <Image src="/cart.png" alt="Cart" width={22} height={22} />
        {isMounted && totalItems > 0 && (
          <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center">
            {totalItems}
          </span>
        )}
      </div>

      {/* Cart Modal */}
      {isCartOpen && <CartModal />}
      {/* Wishlist Modal */}
      {isWishlistOpen && <WishlistModal />}
    </div>
  );
};

export default NavIcons;