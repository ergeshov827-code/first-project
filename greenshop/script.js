

const container = document.createElement("div")
container.className = "container"



const logo = document.createElement("img")
logo.src = "./green/logo.svg"


const a = document.createElement("a")
a.className = "mainSlides"
a.textContent = "Home"

const a1 = document.createElement("a")
a1.className = "mainSlides"
a1.textContent = "Shop"

const a3 = document.createElement("a")
a3.className = "mainSlides"
a3.textContent = "Plant Care"

const a4 = document.createElement("a")
a4.className = "mainSlides"
a4.textContent = "Blogs"



const leftH = document.createElement("div")
leftH.className = "leftH"

const img1 = document.createElement("img")
img1.src = "./green/search.svg"

const img2 = document.createElement("img")
img2.src = "./green/busket.svg"




const button1 = document.createElement("button")

button1.className = "btnGreen"

const span = document.createElement("span")
span.textContent = "Login"

const icon = document.createElement("img")
icon.src = "./green/leave.svg"

button1.append(icon,span)


leftH.append(img1,img2,button1)


container.append(logo, a, a1, a3, a4,leftH)

document.body.append(container)




const section1 = document.createElement("div")
section1.className = "section1"

const section1_left = document.createElement("div")
section1_left.className = "section1_left"

const section1_right = document.createElement("div")
section1_right.className = "section1_right"


const p = document.createElement("p")
p.className = "title"
p.textContent = "Welcome to GreenShop"

const h1 = document.createElement("h1")
h1.className = "mainH1"
h1.textContent = "Let’s Make a Better Planet"

const p1 = document.createElement("p")
p1.className = "text"
p1.textContent = "We are an online plant shop offering a wide range of cheap and trendy plants. Use our plants to create an unique Urban Jungle. Order your favorite plants!"

const button = document.createElement("button")
button.className = "btnGreen"
button.textContent = "SHOP NOW"

const imgS = document.createElement("img")
imgS.src = "./green/imgSlide.svg"

section1_right.append(imgS)
section1_left.append(p,h1,p1,button)


section1.append(section1_left,section1_right)

document.body.append(section1)






function section2() {

    // MAIN SECTION
    const mainsec2 = document.createElement("div")
    mainsec2.className = "mainsec2"


    // LEFT LINKS
    const sec2LeftLinks = document.createElement("div")
    sec2LeftLinks.className = "sec2LeftLinks"


    const h3 = document.createElement("h3")
    h3.className = "Categories"
    h3.textContent = "Categories"

    // hello

    const a1 = document.createElement("a")
    a1.textContent = "House Plants"

    const a2 = document.createElement("a")
    a2.textContent = "Potter Plants"

    const a3 = document.createElement("a")
    a3.textContent = "Seeds"

    const a4 = document.createElement("a")
    a4.textContent = "Small Plants"

    const a5 = document.createElement("a")
    a5.textContent = "Big Plants"

    const a6 = document.createElement("a")
    a6.textContent = "Succulents"

    const a7 = document.createElement("a")
    a7.textContent = "Terrariums"

    const a8 = document.createElement("a")
    a8.textContent = "Gardening"

    const a9 = document.createElement("a")
    a9.textContent = "Accessories"


    sec2LeftLinks.append(
        h3,
        a1,
        a2,
        a3,
        a4,
        a5,
        a6,
        a7,
        a8,
        a9
    )


    // RIGHT MAIN
    const MAINRIGHT = document.createElement("div")
    MAINRIGHT.className = "MAINRIGHT"


    // TOP LINKS
    const topLinks = document.createElement("div")
    topLinks.className = "topLinks"


    const secRightLinks = document.createElement("div")
    secRightLinks.className = "secRightLinks"


    const pL = document.createElement("p")
    pL.textContent = "All Plants"

    const pL2 = document.createElement("p")
    pL2.textContent = "New Arrivals"

    const pL3 = document.createElement("p")
    pL3.textContent = "Sale"


    secRightLinks.append(pL, pL2, pL3)


    // RIGHT EXTRA LINK
    const dopsec2rightLinks = document.createElement("div")
    dopsec2rightLinks.className = "dopsec2rightLinks"


    const pP = document.createElement("p")
    pP.textContent = "Short by: Default sorting"


    dopsec2rightLinks.append(pP)


    topLinks.append(secRightLinks, dopsec2rightLinks)


    // FLOWERS DATA
    const FLOWERS = [
        {
            img: "./green/daisy.svg",
            name: "Daisy",
            prise: "$79.00"
        },

        {
            img: "./green/daisy.svg",
            name: "Rose",
            prise: "$99.00"
        },

        {
            img: "./green/daisy.svg",
            name: "Tulip",
            prise: "$49.00"
        },

        {
            img: "./green/daisy.svg",
            name: "Cactus",
            prise: "$59.00"
        },

        {
            img: "./green/daisy.svg",
            name: "Aloe",
            prise: "$39.00"
        },

        {
            img: "./green/daisy.svg",
            name: "Palm",
            prise: "$119.00"
        }
    ]


    // CARDS
    const CARDS = document.createElement("div")
    CARDS.className = "CARDS"


    FLOWERS.forEach((item) => {

        const card = document.createElement("div")
        card.className = "card"


        const img = document.createElement("img")
        img.src = item.img


        const p = document.createElement("p")
        p.textContent = item.name


        const h4 = document.createElement("h4")
        h4.textContent = item.prise


        card.append(img, p, h4)

        CARDS.append(card)

    })


    // APPEND TO RIGHT
    MAINRIGHT.append(topLinks, CARDS)


    // APPEND TO MAIN SECTION
    mainsec2.append(sec2LeftLinks, MAINRIGHT)


    return mainsec2
}


document.body.append(section2())