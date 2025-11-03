//state
let guests = [];
let singleGuest;

const allGuest = document.querySelector("#allGuest");
const singleGuestDiv = document.querySelector("#singleGuest");
const addGuestForm = document.querySelector("#addGuestForm");

const render = () => {
  const html = guests.map((guest) => {
    return `
            <div>
                <h2 class="gName" data-id="${guest.id}">${guest.name}</h2>
            </div>
        `;
  });

  allGuest.innerHTML = html.join("");

  /* if (!singleGuest) {
    singleGuestDiv.innerHTML = "Click a guest to learn more!";
  } else {
    singleGuestDiv.innerHTML = `
        <div>
            <h2>${singleGuest.name}</h2>
            <h3>${singleGuest.email}</h3>
            <p>${singleGuest.bio}</p>
        </div>
    `;
  } */
  singleGuestDiv.innerHTML = singleGuest
    ? `
        <div>
            <h2>${singleGuest.name}</h2>
            <h3>${singleGuest.email}</h3>
            <p>${singleGuest.bio}</p>
            <button class="guestDelete" data-id="${singleGuest.id}">Delete</button>
        </div>
    `
    : "Click a guest to learn more!";
};

const fetchGuests = async () => {
  try {
    const response = await fetch(
      "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2510-et-web-ft/guests"
    );
    const data = await response.json();
    console.log(data.data);
    guests = data.data;
    render();
  } catch (error) {
    console.error(error);
  }
};

fetchGuests();

allGuest.addEventListener("click", async (event) => {
  if (event.target.classList.contains("gName")) {
    const id = event.target.getAttribute("data-id") * 1;
    /*  try {
      const response = await fetch(
        `https://fsa-crud-2aa9294fe819.herokuapp.com/api/2510-et-web-ft/guests/${id}`
      );
      const data = await response.json();
      console.log(data.data);
      singleGuest = data.data;
      render();
    } catch (error) {
      console.error(error);
    } */
    singleGuest = guests.find((guest) => {
      return guest.id === id;
    });
    render();
  }
});

addGuestForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(addGuestForm);
  const newGuest = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    bio: formData.get("bio"),
    job: formData.get("job"),
  };

  try {
    const response = await fetch(
      "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2510-et-web-ft/guests",
      {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify(newGuest),
      }
    );
    const data = await response.json();
    guests.push(data.data);
    render();
  } catch (error) {
    console.error(error);
  }
});

singleGuestDiv.addEventListener("click", async (event) => {
  if (event.target.classList.contains("guestDelete")) {
    const id = event.target.getAttribute("data-id") * 1;
    console.log(id);
    try {
      await fetch(
        `https://fsa-crud-2aa9294fe819.herokuapp.com/api/2510-et-web-ft/guests/${id}`,
        {
          method: "DELETE",
        }
      );
      guests = guests.filter((guest) => {
        return guest.id !== id;
      });
      singleGuest = null;
      render();
    } catch (error) {
      console.error(error);
    }
  }
});
