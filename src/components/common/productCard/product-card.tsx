//import React from "react";

export function ProductCard() {
  return (
    // <div className="flex flex-col items-center gap-6 p-7 md:flex-row md:gap-8 rounded-2xl">
    //   <img className="size-48 shadow-xl rounded-md" alt="" src="https://tailwindcss.com/_next/static/media/cover.de1997f7.png" />
    //   <div className="flex items-center md:items-start">
    //     <span className="text-2xl font-medium">Class Warfare</span>
    //     <span className="font-medium text-sky-500">The Anti-Patterns</span>
    //     <span className="flex gap-2 font-medium text-gray-600 dark:text-gray-400">
    //       <span>No. 4</span>
    //       <span>·</span>
    //       <span>2025</span>
    //     </span>
    //     </div>
    // </div>




    <div className="w-full pb-6 pt-1">
  <ul className="m-0 grid grid-cols-1 justify-center gap-6 p-0 xss:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-6 xl:gap-[46px]">
    <li className="transition-opacity animate-fadeIn gap-y-4.5 flex flex-col">
      <div className="group relative overflow-hidden rounded-lg">
        <a href="/product/full-hd-led-monitor?type=simple">
          <div className="aspect-[353/283] h-auto truncate rounded-lg">
            <div className="group relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg dark:bg-black border-2 border-transparent">
              <img
                alt="Full HD LED Monitor"
                loading="lazy"
                decoding="async"
                data-nimg="fill"
                className="rounded-lg bg-neutral-100 object-cover transition duration-300 ease-in-out group-hover:scale-105"
                style={{
                  position: "absolute",
                  height: "100%",
                  width: "100%",
                  inset: "0px",
                  color: "transparent"
                }}
                sizes="100vw"
                srcSet="
                  /_next/image?url=https%3A%2F%2Fnextjsv2.bagisto.com%2Fcache%2Foriginal%2Fproduct%2F2359%2F9cvRKAz2wnPHp7hp6jsiyRZLl7T7V6KBYwtc4XHQ.webp&w=640&q=75 640w,
                  /_next/image?url=https%3A%2F%2Fnextjsv2.bagisto.com%2Fcache%2Foriginal%2Fproduct%2F2359%2F9cvRKAz2wnPHp7hp6jsiyRZLl7T7V6KBYwtc4XHQ.webp&w=750&q=75 750w,
                  /_next/image?url=https%3A%2F%2Fnextjsv2.bagisto.com%2Fcache%2Foriginal%2Fproduct%2F2359%2F9cvRKAz2wnPHp7hp6jsiyRZLl7T7V6KBYwtc4XHQ.webp&w=828&q=75 828w,
                  /_next/image?url=https%3A%2F%2Fnextjsv2.bagisto.com%2Fcache%2Foriginal%2Fproduct%2F2359%2F9cvRKAz2wnPHp7hp6jsiyRZLl7T7V6KBYwtc4XHQ.webp&w=1080&q=75 1080w,
                  /_next/image?url=https%3A%2F%2Fnextjsv2.bagisto.com%2Fcache%2Foriginal%2Fproduct%2F2359%2F9cvRKAz2wnPHp7hp6jsiyRZLl7T7V6KBYwtc4XHQ.webp&w=1200&q=75 1200w,
                  /_next/image?url=https%3A%2F%2Fnextjsv2.bagisto.com%2Fcache%2Foriginal%2Fproduct%2F2359%2F9cvRKAz2wnPHp7hp6jsiyRZLl7T7V6KBYwtc4XHQ.webp&w=1920&q=75 1920w,
                  /_next/image?url=https%3A%2F%2Fnextjsv2.bagisto.com%2Fcache%2Foriginal%2Fproduct%2F2359%2F9cvRKAz2wnPHp7hp6jsiyRZLl7T7V6KBYwtc4XHQ.webp&w=2048&q=75 2048w,
                  /_next/image?url=https%3A%2F%2Fnextjsv2.bagisto.com%2Fcache%2Foriginal%2Fproduct%2F2359%2F9cvRKAz2wnPHp7hp6jsiyRZLl7T7V6KBYwtc4XHQ.webp&w=3840&q=75 3840w
                "
                src="https://bagisto-headless.vercel.app/_next/image?url=https%3A%2F%2Fnextjsv2.bagisto.com%2Fcache%2Foriginal%2Fproduct%2F2359%2F9cvRKAz2wnPHp7hp6jsiyRZLl7T7V6KBYwtc4XHQ.webp&w=3840&q=75"
              />

            </div>
          </div>
        </a>

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-x-4 rounded-full border-[1.5px] border-white bg-white/70 px-4 py-1.5 text-xs font-semibold text-black opacity-0 shadow-2xl backdrop-blur-md duration-300 group-hover:opacity-100 dark:text-white">
          <button
            aria-disabled="false"
            aria-label="Add to cart"
            className="flex w-full cursor-pointer items-center justify-center px-4 rounded-full min-h-8 tracking-wide hover:opacity-90"
            type="button"
          >
            <svg
              className="fill-ptimary h-5 w-5 dark:fill-transparent size-6 -rotate-6 stroke-black stroke-[1.5]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <div>
        <h2 className="mb-2.5 text-base font-medium md:text-lg">Full HD LED Monitor</h2>
        <p className="text-xs font-semibold md:text-sm">$4,000.00</p>
      </div>
    </li>
  </ul>
</div>


    






  );
}
