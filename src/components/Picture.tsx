import React from 'react'
import { Picture } from "astro-imagetools/components";
export default function img() {
  return (
    <Picture
      src="/public/blog-images/remindme/remindme.png"
      alt="A landscape image"
      width="700"
      />
  )
}
