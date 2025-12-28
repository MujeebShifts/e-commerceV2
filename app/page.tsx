"use client";
import { useState } from "react";
export default function Home() {
  let categories = ["Monitors", " CPU", "Mouse", "keyboard"];
  const [products, setProducts] = useState([]);
  async function fetcher() {
    const res = await fetch("https://dummyjson.com/products");
    const data = await res.json();
    console.log(data);
    setProducts(data.products);
  }
  return (
    <div className="bg-yellow-100 flex min-h-screen flex-col p-5 space-y-2">
      <div
        onClick={fetcher}
        className="bg-slate-400 rounded-2xl p-2 h-fit hover:bg-slate-200 hover:p-3 text-black transition duration-700 justify-center items-center text-center"
      >
        Fetch Data
      </div>
      <div className="bg-slate-300 outline-2 outline-black  hover:bg-slate-300 h-15 w-full flex justify-between items-center p-5">
        <div className="bg-slate-400 rounded-2xl p-2 h-fit hover:bg-slate-200 hover:p-3 text-black transition duration-700 justify-center items-center">
          LOGO
        </div>
        <div className=" gap-x-10 flex flex-row">
          <button className="bg-slate-400 rounded-2xl p-2 h-fit hover:bg-slate-200 hover:p-3 text-black transition duration-700 justify-center items-center">
            Home
          </button>
          <button className="bg-slate-400 rounded-2xl p-2 h-fit hover:bg-slate-200 hover:p-3 text-black transition duration-700 justify-center items-center">
            Products
          </button>
          <button className="bg-slate-400 rounded-2xl p-2 h-fit hover:bg-slate-200 hover:p-3 text-black transition duration-700 justify-center items-center">
            About Us
          </button>
        </div>
        <div className="bg-slate-400 rounded-2xl p-2 h-fit hover:bg-slate-200 hover:p-3 text-black transition duration-700 justify-center items-center">
          Cart
        </div>
      </div>
      <div className="bg-zinc-200 outline-2 outline-black h-15 w-full flex flex-row justify-center items-center gap-x-10  hover:bg-slate-300 transition-all">
        {categories.map((cat, index) => (
          <div
            key={cat + index}
            className="bg-slate-400 rounded-2xl p-2 h-fit hover:bg-slate-200 hover:p-3 text-black transition-all duration-700 justify-center items-center"
          >
            {cat}
          </div>
        ))}
      </div>
      <div className="bg-slate-400 outline-2 outline-black min-h-10 w-full  grid grid-cols-4 p-4 gap-5">
        {products.map(
          (
            prod: { title: string; description: string; images: string[] },
            i
          ) => (
            <Product
              key={prod.title + i}
              title={prod.title}
              description={prod.description}
              imgSrc={prod.images[0]}
            />
          )
        )}{" "}
      </div>

      {/* <div className="bg-blue-300 outline-2 outline-black h-10 w-full"></div> */}
    </div>
  );
}
function Product({
  title,
  description,
  imgSrc,
}: {
  title: string;
  description: string;
  imgSrc: string;
}) {
  return (
    <div className="text-black bg-slate-200 rounded-3xl space-y-3 p-4 flex flex-col justify-center ">
      <img className="h-40" src={imgSrc} alt="Image" />
      <h1 className="text-xl  font-bold">{title}</h1>
      <h5 className="text-xs ">{description}</h5>
      <button className="bg-slate-800 text-center w-full text-white rounded-2xl h-10 cursor-pointer hover:bg-slate-400 hover:h-11 transition-all duration-700 ">
        Add to Cart
      </button>
    </div>
  );
}
