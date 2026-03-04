import React, { useState } from "react";
import { BiSolidStar, BiCheck, BiLogoMeta } from "react-icons/bi";
import { IconEye, IconEyeOff } from "@tabler/icons-react";

const Login = ({ onLogin }) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="flex min-h-screen">
            <div className="hidden lg:flex w-1/2 relative text-white p-16 flex-col justify-between overflow-hidden">

                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#0CC8A820,transparent_40%),radial-gradient(circle_at_80%_80%,#ff6a0020,transparent_40%),#0F0F0F]" />

                <div className="relative z-10 flex items-center gap-2 text-lg font-semibold">
                    <div className="w-4 h-4 bg-primary rounded-full"></div>
                    aps
                </div>

                <div className="relative z-10 max-w-lg">
                    <h1 className="text-4xl font-semibold leading-tight mb-6">
                        Expert level Cybersecurity <br />
                        in <span className="text-primary">hours</span> not weeks.
                    </h1>

                    <p className="mb-4 text-base">What's Included :</p>

                    <div className="space-y-4 text-sm">
                        <p className="flex items-center gap-[10px]">
                            <BiCheck className="text-primary" />
                            Effortlessly spider and map targets to uncover hidden security flaws
                        </p>
                        <p className="flex items-center gap-[10px]">
                            <BiCheck className="text-primary" />
                            Deliver high-quality, validated findings in hours, not weeks.
                        </p>
                        <p className="flex items-center gap-[10px]">
                            <BiCheck className="text-primary" />
                            Generate professional, enterprise-grade security reports automatically.
                        </p>
                    </div>
                </div>

                <div className="relative z-10 text-sm">
                    <div className="flex items-center gap-[10px] mb-2 text-base">
                        <BiSolidStar className="text-primary" />
                        <span className="text-white">Trustpilot</span>
                    </div>

                    <span className="text-white font-medium text-[20px]">
                        Rated 4.5/5.0
                    </span>
                    <span className="text-gray-400"> (100k+ reviews)</span>
                </div>
            </div>
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8">

                <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-10 text-black">

                    <h2 className="text-3xl font-semibold text-center mb-2">
                        Sign up
                    </h2>

                    <p className="text-center text-sm text-gray-600 mb-6">
                        Already have an account?{" "}
                        <span className="text-primary cursor-pointer underline">
                            Log in
                        </span>
                    </p>

                    <form
                        className="space-y-4"
                        onSubmit={(e) => {
                            e.preventDefault();
                            onLogin();
                        }}
                    >

                        <input
                            type="text"
                            placeholder="First name*"
                            className="h-11 px-4 text-gray-700 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-primary"
                        />

                        <input
                            type="text"
                            placeholder="Last name*"
                            className="h-11 px-4 text-gray-700 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-primary"
                        />

                        <input
                            type="email"
                            placeholder="Email address*"
                            className="h-11 px-4 text-gray-700 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-primary"
                        />

                        <div className="relative w-full">
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Password (8+ characters)*"
                                className="h-11 px-4 pr-10 text-gray-700 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-primary"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition cursor-pointer"
                            >
                                {showPassword ? (
                                    <IconEye size={20} stroke={1.5} />
                                ) : (
                                    <IconEyeOff size={20} stroke={1.5} />
                                )}
                            </button>
                        </div>

                        <div className="flex items-start gap-2 text-xs text-gray-600 mt-2">
                            <input type="checkbox" className="accent-[#0E9E9E]" />
                            <p>
                                I agree to Aps's{" "}
                                <span className="text-[#0758EB] underline cursor-pointer">
                                    Terms & Conditions
                                </span>{" "}
                                and acknowledge the{" "}
                                <span className="text-[#0758EB] underline cursor-pointer">
                                    Privacy Policy
                                </span>
                            </p>
                        </div>

                        <button className="w-full bg-primary text-white font-medium h-11 rounded-full mt-4 
transition-all duration-300 
hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/40 
active:translate-y-0 active:shadow-md cursor-pointer">
                            Create account
                        </button>
                    </form>

                    <div className="flex justify-center gap-4 my-4">

                        <button className="flex-1 h-10 bg-black rounded-full flex items-center justify-center transition duration-300 hover:bg-gray-800 hover:scale-105 cursor-pointer">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="white"
                                className="w-5 h-5"
                            >
                                <path d="M16.365 1.43c0 1.14-.41 2.18-1.23 3.1-.82.92-1.83 1.46-3.03 1.37-.08-1.07.42-2.2 1.2-3.02.78-.83 2.05-1.45 3.06-1.45zM20.92 17.08c-.54 1.25-.8 1.81-1.49 2.95-.96 1.57-2.31 3.53-3.98 3.54-1.49.02-1.87-.97-3.89-.96-2.02.01-2.43.98-3.92.97-1.67-.02-2.94-1.79-3.9-3.36-2.68-4.38-2.96-9.53-1.31-12.08 1.17-1.82 3.01-2.88 4.75-2.88 1.79 0 2.91.98 4.39.98 1.44 0 2.31-.98 4.37-.98 1.55 0 3.19.85 4.36 2.31-3.84 2.11-3.22 7.6.62 9.51z" />
                            </svg>
                        </button>

                        <button className="flex-1 h-10 bg-gray-100 rounded-full flex items-center justify-center transition duration-300 hover:bg-gray-200 hover:scale-105 cursor-pointer">
                            <img
                                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                                alt="Google"
                                className="w-5 h-5"
                            />
                        </button>

                        <button className="flex-1 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center transition duration-300 hover:bg-blue-600 hover:scale-105 cursor-pointer">
                            <BiLogoMeta className="text-2xl" />
                        </button>

                    </div>

                </div>
            </div>
        </div>
    );
};

export default Login;