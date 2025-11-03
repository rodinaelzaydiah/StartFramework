import React from 'react'

import Lottie from "lottie-react";
import notFoundAnim from "./404.json.json";

export default function NotFound() {
  return (
    <div className='pt-5 mt-5'>
      <Lottie animationData={notFoundAnim} className='w-25 ms-auto me-auto mt-5 pt-5' loop />
    </div>
  );
}






