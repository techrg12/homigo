"use client"

import { useState } from "react";
import PropertyArt from "../home/property-art";
import Image from "next/image";
import type {PropertyArt as Art} from "@/lib/dummy-data"

type PropertyCoverProps = {
    src: string | null,
    title: string,
    art: Art
}

const PropertyCover = ({src, title, art}: PropertyCoverProps) => {
const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return <PropertyArt art={art} className="h-[78%] w-[70%]" />;   // fallback
  }
  return (
    <Image src={src} alt={title} fill className="object-cover"
           onError={() => setFailed(true)} />                       // fail → fallback
  );
}

export default PropertyCover