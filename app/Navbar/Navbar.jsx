"use client";

import { useContext, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Bars3Icon,
  XMarkIcon,
  UserIcon,
  UserPlusIcon,
} from "@heroicons/react/24/outline";
import { ThemeContext } from "../Context/Loginstate";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scroll, setScroll] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);
  const [openSignUp, setOpenSignUp] = useState(false);
  const pathName = usePathname();

  const { loginState, setLoginState } = useContext(ThemeContext);

  // Debug: Log loginState changes
  useEffect(() => {
    console.log("Current loginState:", loginState);
  }, [loginState]);

  // Change Navbar Style on Scroll
  useEffect(() => {
    const handleScroll = () => setScroll(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when Login or Signup opens
  useEffect(() => {
  if ((openLogin || openSignUp) && open === true) {
    setOpen(false);
  }
}, [openLogin, openSignUp, open]);


   const validationSchema = Yup.object({
    name: Yup.string()
      .min(3, "Name must be at least 3 characters")
      .required("Name is required"),
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
    rePassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Confirm password is required"),
    phone: Yup.string()
      .matches(/^[0-9]{10,15}$/, "Phone must be between 10–15 digits")
      .required("Phone is required"),
    });

    
  // 🧾 Validation Schema
  const validationSchema2 = Yup.object({
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

     const handleSubmit = async (values, { resetForm }) => {
      try {
        const response = await axios.post(
          "https://ecommerce.routemisr.com/api/v1/auth/signup",
          values
        );
        console.log("Signup API Response:", response);
        if (response && response.data) {
          console.log("Signup successful, setting loginState to true");
          // setLoginState(true);
          return true;
        }
        return false;
      } catch (error) {
        console.error("Signup error details:", error.response?.data || error.message);
        // Show specific error message
        const errorMessage = error.response?.data?.message || error.message || "Signup failed";
        throw new Error(errorMessage);
      }
    }

    const handleSubmit2 = async (values, { setSubmitting, resetForm }) => {
      try {
        const response = await axios.post(
          "https://ecommerce.routemisr.com/api/v1/auth/signin",
          values
        );
        console.log("Login API Response:", response);
        if (response && response.data) {
          console.log("Login successful, setting loginState to true");
          setLoginState(true);
          return true;
        }
        return false;
      } catch (error) {
        console.error("Login error details:", error.response?.data || error.message);
        // Show specific error message
        const errorMessage = error.response?.data?.message || error.message || "Login failed";
        throw new Error(errorMessage);
      }
    }

    const handleLogout = () => {
      setLoginState(false);
      setOpenLogin(false);
      setOpenSignUp(false);
    }

  return (
    <nav
      className={`fixed z-50 left-1/2 -translate-x-1/2 transition-all duration-500 ease-in-out bg-white/90 backdrop-blur-lg shadow-md ${
        scroll ? "top-0 w-full rounded-none" : "top-6 w-[calc(100vw-50px)] rounded-[28px]"
      }`}
    >
      <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image
            src="https://tecdn.b-cdn.net/img/Photos/Avatars/img%20(31).webp"
            alt="logo"
            width={35}
            height={35}
            className="rounded-full"
          />
          <span className="text-2xl font-bold text-blue-600">MyBrand</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8">
          {[
            { name: "Home", href: "/" },
            { name: "About", href: "/About" },
            { name: "Products", href: "/products" },
            { name: "Contact", href: "/contact" },
          ].map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className={`text-[17px] font-semibold transition ${
                  pathName === item.href
                    ? "text-blue-600"
                    : "text-gray-800 hover:text-blue-600"
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-4">
          {loginState === true ? (
            /* Logout Button */
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-xl bg-red-600 text-white px-5 py-2.5 font-semibold shadow-sm transition-all duration-300 hover:bg-red-700 hover:scale-105"
              
            >
              <XMarkIcon className="w-5 h-5" />
              Logout
            </button>
          ) : (
            <>
              {/* Log In */}
              <button
                onClick={() => {
                  setOpenLogin(true);
                  setOpenSignUp(false);
                }}
                className="flex items-center gap-2 rounded-xl bg-white text-blue-600 px-5 py-2.5 font-semibold border border-blue-500 shadow-sm transition-all duration-300 hover:bg-blue-50 hover:scale-105"
              >
                <UserIcon className="w-5 h-5" />
                Log In
              </button>

              {/* Sign Up */}
              <button
                onClick={() => {
                  setOpenSignUp(true);
                  setOpenLogin(false);
                }}
                className="flex items-center gap-2 rounded-xl bg-blue-600 text-white px-5 py-2.5 font-semibold shadow-sm transition-all duration-300 hover:bg-blue-700 hover:scale-105"
              >
                <UserPlusIcon className="w-5 h-5" />
                Sign Up
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button onClick={() => {setOpen(!open);
            setOpenLogin(false);
            setOpenSignUp(false);}}
           className="text-blue-600">
            {open ? (
              <XMarkIcon className="w-7 h-7" />
            ) : (
              <Bars3Icon className="w-7 h-7" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg transition-all duration-300 fixed z-50 top-[150%] left-1/2 w-[80vw] h-[50vh] -translate-x-1/2  flex justify-center items-center rounded-xl">
          <ul className="flex flex-col items-center justify-between space-y-8 py-4">
            {[
              { name: "Home", href: "/" },
              { name: "About", href: "/About" },
              { name: "Products", href: "/products" },
              { name: "Contact", href: "/contact" },
            ].map((item) => (
              <li key={item.name}>
                <Link
                scroll={true}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`text-[17px] font-medium transition ${
                    pathName === item.href
                      ? "text-blue-600"
                      : "text-gray-800 hover:text-blue-600"
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
            <li className="flex gap-3">
              {loginState === true ? (
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                >
                  <XMarkIcon className="w-5 h-5" />
                  Logout
                </button>
              ) : (
                <>
                  <button
                    onClick={() => setOpenLogin(true)}
                    className="flex items-center gap-1 bg-white border border-blue-500 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition"
                  >
                    <UserIcon className="w-5 h-5" />
                    Log In
                  </button>
                  <button
                    onClick={() => setOpenSignUp(true)}
                    className="flex items-center gap-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    <UserPlusIcon className="w-5 h-5" />
                    Sign Up
                  </button>
                </>
              )}
            </li>
          </ul>
        </div>
      )}

      {/* Overlay */}
      {(openLogin || openSignUp) && (
        <div
          onClick={() => {
            setOpenLogin(false);
            setOpenSignUp(false);
          }}
          className=""
        ></div>
      )}

      {/* Login Modal */}
      <div
        className={`${
          openLogin ? "flex" : "hidden"
        }   transition-all duration-300 fixed z-50 top-[150%] left-1/2 w-[80vw] h-[60vh] -translate-x-1/2   justify-center items-center rounded-xl`}
      >
        <div className="bg-white w-[90%] sm:w-[400px] rounded-2xl h-full shadow-lg p-6 relative animate-fadeIn flex flex-col justify-center">
          <div className="flex justify-center items-center  ">
      <div className=" p-8 rounded-2xl  w-[90%] max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">
          Log In
        </h2>

        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={validationSchema2}
          
          onSubmit={async (values, { resetForm }) => {
            try {
              const success = await handleSubmit2(values, { resetForm });
              if (success) {
                alert("Login Successful!");
                setOpenSignUp(false);
                setOpenLogin(false); // Close login modal after successful login
                resetForm();
              }
            } catch (error) {
              // Show specific error message from API
              const errorMessage = error.message || "Login failed. Please check your credentials and try again.";
              alert(errorMessage);
            }
          }}
        >
          {({ isSubmitting }) => (
            <Form className="flex flex-col gap-4">
              {/* Email */}
              <div>
                <label className="block text-gray-700 mb-1">Email</label>
                <Field
                  type="email"
                  name="email"
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-gray-700 mb-1">Password</label>
                <Field
                  type="password"
                  name="password"
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-all font-semibold"
              >
                {isSubmitting ? "Logging in..." : "Log In"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
          <button
            onClick={() => setOpenLogin(false)}
            className="absolute top-3 right-3 text-gray-500 hover:text-red-500"
          >
            ✕
          </button>
          <button className=" p-2 text-gray-500 hover:text-blue-500"
          onClick={()=>{setOpenLogin(!openLogin);
                        setOpenSignUp(!openSignUp); 
          }}>
            SignUp
          </button>
        </div>
      </div>

      {/* Sign Up Modal */}
      <div
        className={`${
          openSignUp ? "flex" : "hidden"
        }    transition-all duration-300 fixed z-50 top-[100%]  left-1/2 w-[80vw] h-[85vh] ssm:h-[100vh] -translate-x-1/2   justify-center items-center rounded-xl `}
      >
        <div className="bg-white w-[90%] sm:w-[400px] rounded-2xl h-full shadow-lg p-6 relative animate-fadeIn flex flex-col justify-center">
           <div className="flex justify-center items-center h-screen ">
      <div className=" p-4 rounded-2xl  w-[90%] max-w-sm">
        <h2 className="text-2xl font-semibold mb-6 text-center text-blue-600">
          Sign Up
        </h2>
        <Formik
          initialValues={{
            name: "",
            email: "",
            password: "",
            rePassword: "",
            phone: "",
          }}
          validationSchema={validationSchema}
          
          onSubmit={async (values, { resetForm }) => {
            try {
              const success = await handleSubmit(values, { resetForm });
              if (success) {
                alert("Sign Up Successful!");
                setOpenSignUp(false);
                setOpenLogin(true);
                resetForm();
              }
            } catch (error) {
              // Show specific error message from API
              const errorMessage = error.message || "Sign up failed. Please check your information and try again.";
              alert(errorMessage);
            }
          }}
        >
          {({ isSubmitting }) => (
            <Form className="flex flex-col gap-1">
              {/* Name */}
              <div>
                <label className="block text-gray-700 mb-0">Name</label>
                <Field
                  type="text"
                  name="name"
                  className="w-full px-1 py-1 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="name"
                  component="div"
                  className="text-red-500 text-[10px] line-clamp-1 mt-0"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-700 mb-0">Email</label>
                <Field
                  type="email"
                  name="email"
                  className="w-full px-1 py-1 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-500 text-[10px] line-clamp-1  mt-0"
                />
              </div>

              <div className="flex flex-col smd:flex-row  gap-1" >
                {/* Password */}
              <div>
                <label className="block text-gray-700 mb-1">Password</label>
                <Field
                  type="password"
                  name="password"
                  className="w-full px-1 py-1 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-500 text-[10px] line-clamp-1  mt-0"
                />
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-gray-700 mb-0">
                  Confirm Password
                </label>
                <Field
                  type="password"
                  name="rePassword"
                  className="w-full px-1 py-1 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="rePassword"
                  component="div"
                  className="text-red-500 text-[10px] line-clamp-1  mt-0"
                />
              </div>

              </div>

              {/* Phone */}
              <div>
                <label className="block text-gray-700 mb-0">Phone</label>
                <Field
                  type="text"
                  name="phone"
                  className="w-full px-1 py-1 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="phone"
                  component="div"
                  className="text-red-500 text-[10px] line-clamp-1  mt-0"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-0 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-all font-semibold"
              >
                {isSubmitting ? "Submitting..." : "Sign Up"}
              </button>
              <button
            onClick={() => setOpenSignUp(false)}
            className="absolute top-3 right-3 text-gray-500 hover:text-red-500"
          >
            ✕
          </button>
          <button className=" p-2 text-gray-500 hover:text-blue-500"
          onClick={()=>{setOpenLogin(!openLogin);
                        setOpenSignUp(!openSignUp); 
          }}>
            Login
          </button>
            </Form>
          )}
        </Formik>
        
      </div>
    </div>
        </div>
      </div>
    </nav>
  );
}
