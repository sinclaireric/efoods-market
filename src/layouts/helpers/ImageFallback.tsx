"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const ImageFallback = (props: any) => {
  const { src, fallback = "/images/no-image.png", ...rest } = props;
  
  // If src is empty, null, or undefined, use fallback immediately
  const initialSrc = src && src.trim() !== "" ? src : fallback;
  const [imgSrc, setImgSrc] = useState(initialSrc);

  useEffect(() => {
    // Update image source when src prop changes, but check if it's valid
    const newSrc = src && src.trim() !== "" ? src : fallback;
    setImgSrc(newSrc);
  }, [src, fallback]);

  return (
    <Image
      {...rest}
      src={imgSrc || fallback}
      onError={() => {
        if (fallback) {
          setImgSrc(fallback);
        }
      }}
    />
  );
};

export default ImageFallback;
