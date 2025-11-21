const users = [
    {
        name: "Amisha Rathore",
        pic: "https://i.pinimg.com/736x/cd/9b/1c/cd9b1cf5b96e8300751f952488d6c002.jpg",
        bio: "Silent chaos in a loud world 🌌 | not for everyone",
    },
    {
        name: "Amita Mehta",
        pic: "https://i.pinimg.com/736x/1f/2f/85/1f2f856bf3a020ed8ee9ecb3306ae074.jpg",
        bio: "Main character energy 🎬 | coffee > everything ☕✨",
    },
    {
        name: "Isha Oberoi",
        pic: "https://i.pinimg.com/736x/23/48/7e/23487ef1268cfe017047a0640318c0d0.jpg",
        bio: "Walking through dreams in Doc Martens ☁️🖤 | late night thinker",
    },
    {
        name: "Ojin Oklawa",
        pic: "https://i.pinimg.com/736x/01/be/94/01be94b0b5bf03a50b5d6c4bfec78063.jpg",
        bio: "Too glam to give a damn 💅 | filter free soul",
    },
    {
        name: "Diya Bansal",
        pic: "https://www.shutterstock.com/shutterstock/photos/2496334841/display_1500/stock-photo-young-caucasian-man-isolated-on-pink-background-pointing-front-with-happy-expression-2496334841.jpg",
        bio: "A little chaos, a lot of grace ✨ | just vibes 🌸",
    },
    {
        name: "Rohan Kapoor",
        pic: "https://www.shutterstock.com/shutterstock/photos/1349168915/display_1500/stock-photo-man-with-blue-jacket-over-yellow-wall-shouting-through-a-megaphone-1349168915.jpg",
        bio: "Dream big, hustle harder 🚀 | chai lover ☕",
    },
    {
        name: "Sanya Malhotra",
        pic: "https://www.shutterstock.com/shutterstock/photos/1392411218/display_1500/stock-photo-young-man-over-isolated-blue-wall-and-looking-in-the-distance-with-binoculars-1392411218.jpg",
        bio: "Lost in books 📚 | found in music 🎶",
    }
];



// Task - Show all users
//      - Filter that one based on Input
//      - Show the filtered users


const h2 = document.createElement("h2");    // To display No user found
function showUsers(arr) {
    
    document.querySelector(".cards").innerHTML = "";

    if (arr.length === 0) {     // for No user found
        h2.textContent = "No User Found";
        h2.style.color = "white";
        document.querySelector(".cards").appendChild(h2);   // to display no user found
        return;
    }

    arr.forEach(function (user) {
        // Create main card div
        const card = document.createElement("div");
        card.classList.add("card");

        // Create image element
        const img = document.createElement("img");
        img.src = user.pic;
        img.classList.add("bg-img");

        // Create blurred layer
        const blurredLayer = document.createElement("div");
        blurredLayer.style.backgroundImage = `url(${user.pic})`;
        blurredLayer.classList.add("blurred-layer");

        // Create content div
        const content = document.createElement("div");
        content.classList.add("content");

        // Create heading
        const h3 = document.createElement("h3");
        h3.textContent = user.name;

        // Create paragraph
        const p = document.createElement("p");
        p.textContent = user.bio;

        // Append elements inside content
        content.appendChild(h3);
        content.appendChild(p);

        // Append all parts inside card
        card.appendChild(img);
        card.appendChild(blurredLayer);
        card.appendChild(content);

        
        h2.textContent = "";   // Clear no user found message

        // Finally append card to body (or another container)
        document.querySelector(".cards").appendChild(card);

    })
}
showUsers(users);

let inp = document.querySelector(".inp");
inp.addEventListener("input", () => {
    // console.log(inp.value);
    let newUsers = users.filter((user) => {
        return user.name.toLowerCase().startsWith(inp.value.toLowerCase());

    });
    showUsers(newUsers);
});

