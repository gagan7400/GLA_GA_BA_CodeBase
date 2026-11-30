import ProductCard from "./ProductCard";
let data = [
    { name: "iphone1", brand: "apple", img: "https://picsum.photos/200/200?ramdom=1" },
    { name: "iphone4", brand: "apple", img: "https://picsum.photos/200/200?ramdom=4" },
]
function Home() {
    return (
        <div className="home">
            <div className="cards">
                {data.map((v, i) => {
                    return <ProductCard key={i} img={v.img} name={v.name} brand={v.brand} />
                })
                }
            </div>
        </div>
    )
}
export default Home;
//GA :- 14,20,34,
// BA:-1,7,11,12,19,20,22,24,25,27,30,31,34,35,

// import ProductCard from "./ProductCard";
// function Home() {
//     return (
//         <>
//             <h1>hello Home Component</h1>
//             <div className="cards">
//                 <ProductCard img="favicon.svg" name="redmi6i" brand="redmi" />
//                 <ProductCard img="favicon.svg" name="redmi7i" brand="redmi" />
//                 <ProductCard img="favicon.svg" name="redmi8i" brand="redmi" />
//                 <ProductCard> <h1> hello world</h1> </ProductCard>
//             </div>
//         </>
//     )
// }
// export default Home;
// export {Home} // named exported

{/* <></> :- react fragment  */ }