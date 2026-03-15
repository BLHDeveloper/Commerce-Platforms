"use client";

import React from "react";
import Button from "./button";
import SearchIcon from "./searchIcon";
import Logo from "./logo";

const SearchNavigationBar = () => {
  const handleQuickOrderClick = () => {
    console.log("Quick Order Button Clicked");
  };

  return (
    <div className="flex w-full h-auto min-h-[80px] container-page py-4 justify-between items-center bg-white border-b border-[#EAECEE] gap-4 flex-wrap md:flex-nowrap">
      <Logo />
      <SearchIcon />
      <Button
        onClick={handleQuickOrderClick}
        label="Quick Order Form"
      />
    </div>
  );
};

export default SearchNavigationBar;
