const images = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUx1Y3idLhwL6oxPPXPKl4zbIwtCBokv1R4A&s",
  "https://www.cortinawatch.com/wp-content/uploads/2025/04/Patek-Philippe_5308G-001_Cortina-Watch-homepage-banner-mobile.webp",
  "https://aodour.pk/cdn/shop/files/5de0bf07-a60f-4614-a5dc-287853b1f462.jpg?v=1750162888&width=1200",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX9q-yagYsdZoe-XmlshxJyrMll6O_1I24CQ&s",
  "https://i0.wp.com/watchcentre.pk/wp-content/uploads/2022/04/curren-8371-skin-color-leather-strap-blue-dial-mens-watch.jpg?fit=800%2C800&ssl=1",
  "https://media.beaverbrooks.co.uk/i/beaverbrooks/bulova-collections-marine-star-0425?fmt=jpg&fmt.jpeg.interlaced=true&img404=default-404",
];

fetch("https://dummyjson.com/products/1")
  .then((res) => res.json())
  .then((data) => {
    document.getElementById("tit").innerText = data.title;
    document.getElementById("price").innerHTML = data.price;
    document.getElementById("descrip").innerHTML = data.description;
    document.getElementById("rate").innerHTML = data.rating;
    document.getElementById("category").innerHTML = data.category;
    document.getElementById("main-img").setAttribute("src", images[0]);
    for (let i = 0; i < images.length; i++) {
      document.getElementById("img" + (i + 1)).src = images[i];
    }
  });

const thumbs = document.querySelectorAll(".item");

thumbs.forEach((img) => {
  img.addEventListener("click", function () {
    document.getElementById("main-img").src = this.src;
  });
});
