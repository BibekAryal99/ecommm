"use client";
import { SignIn } from "@clerk/nextjs";
const LoginPage = () => {
  return (
    <div className="h-[calc(100vh-80px)] px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 flex items-center justify-center">
      <SignIn />
    </div>
  );
};
export default LoginPage;
