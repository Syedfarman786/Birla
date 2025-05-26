"use client";
import React from "react";
import Link from "next/link";

const ThankYouScreen = () => {
  const breadcrumbData = [{ label: "Home", href: "/" }, { label: "Thank You" }];
  return (
    <>
      <div className="px-8 py-20 bg-[#ECE9E4]">
        <h1
          className="text-[42px] font-bold text-center mb-2 text-black"
          style={{ lineHeight: "1.2" }}
        >
          Thank You for reaching out to us
        </h1>
        <p className="text-center text-[20px]">
          We appreciate your interest in our world of innovative, sustainable
          building solutions.
        </p>
        <p className="text-center mb-6 mt-1 text-[20px]">
          A member of our team will reach out to you shortly to assist with your
          query.
        </p>
        <p className="text-center my-1 text-[20px]">Need something urgent?</p>
        <p className="text-center text-[20px]">
          Call us at{" "}
          <a href="tel:180042542599" className="font-bold ">
            1800-425-42599
          </a>{" "}
          or email{" "}
          <a href="mailto:customer.care@birlanu.com" className=" font-bold">
            customer.care@birlanu.com
          </a>
        </p>
        <div className="flex justify-center mt-6">
          <Link
            href="/"
            style={{ textTransform: "uppercase" }}
            className="px-4 py-2 bg-[#a59186] font-bold text-white uppercase"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </>
  );
};

export default ThankYouScreen;
