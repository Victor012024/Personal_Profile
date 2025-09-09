const addAboutProfile = document.querySelector(".About-profile");
const contactProfile = document.querySelector(".contact-profile");
const homePage = document.querySelector(".home-page");
const navLink = document.querySelectorAll("li");
const navBar = document.querySelector(".nav-bar");

navLink.forEach((nav) => {
  nav.addEventListener("click", function (e) {
    e.preventDefault();
    navLink.forEach((nav) => nav.classList.remove("active"));
    nav.classList.add("active");
    if (nav.textContent == "Home") {
      showHome();
    } else if (nav.textContent == "About") {
      showAbout();
    } else if (nav.textContent == "Contact Me") {
      showContact();
    }
  });
});

function showHome() {
  contactProfile.classList.add("hidden");
  addAboutProfile.classList.add("hidden");
  homePage.classList.remove("hidden");
}

function showAbout() {
  addAboutProfile.classList.remove("hidden");
  contactProfile.classList.add("hidden");
  homePage.classList.add("hidden");

  addAboutProfile.innerHTML = "";

  fetch("../Data/info.json")
    .then((response) => response.json())
    .then((data) => {
      data.map((info) => {
        console.log(info);
        const newMessage = document.createElement("div");
        newMessage.innerHTML = `
      <div class = "profile">
      <h1>About</h1>
      <div class ="section">
      <section>
      <p>${info.about}</p>
      </section>
       <br>
       <section>
      <h1>Hobbies</h1>
      <ul>
      <li>${info.hobbies[0]}</li>
      <li>${info.hobbies[1]}</li>
      <li>${info.hobbies[2]}</li>
      <li>${info.hobbies[3]}</li>
      <li>${info.hobbies[4]}</li>
      </ul>
      </section>
       <br>

       <section>
      <h1>Skills</h1>
      <ul>
      <li>${info.Skills[0]}</li>
      <li>${info.Skills[1]}</li>
      <li>${info.Skills[2]}</li>
      <li>${info.Skills[3]}</li>
      <li>${info.Skills[4]}</li>
      </ul>
      </section>
      </div>
      </div>
      `;
        addAboutProfile.appendChild(newMessage);
      });
    })
    .catch((err) => {
      console.error("error", err);
    });
}

function showContact() {
  addAboutProfile.classList.add("hidden");
  contactProfile.classList.remove("hidden");
  homePage.classList.add("hidden");

  const contactInfo = document.createElement("div");

  contactProfile.innerHTML = "";
  contactInfo.innerHTML = `
  <form id="myForm">
  <h2>Contact Information</h2>
  <div>
    <label for="name">Full Name:</label>
    <input type="text" id="name" name="name" placeholder="Enter your full name"  required>
  </div>

  <div>
    <label for="email">Email Address:</label>
    <input type="email" id="email" name="email" placeholder="Enter your email"  required>
  </div>

  <div>
    <label for="phone">Phone Number:</label>
    <input type="tel" id="phone" name="phone" value="+234 703 818 5752" placeholder="Enter your phone number"  readonly>
  </div>

  <div>
    <button onclick="validateForm()" type="submit">Submit</button>
  </div>
</form>
  `;
  contactProfile.appendChild(contactInfo);
}

function validateForm() {
  let name = document.getElementById("name");
  let email = document.getElementById("email");
  let number = document.getElementById("phone");

  let nameValue = name.value;
  let emailValue = email.value;
  let numValue = number.value;

  if (
    name.value.trim() === "" ||
    email.value.trim() === "" ||
    number.value.trim() === ""
  ) {
    alert("Please fill all the fields to continue");
    return false;
  } else {
    const newEntry = { nameValue, emailValue, numValue };
    let entries = JSON.parse(localStorage.getItem("formData")) || [];
    entries.push(newEntry);
    localStorage.setItem("formData", JSON.stringify(entries));
    Swal.fire({
      position: "left-end",
      icon: "success",
      title: "Your Contact has been saved!!",
      showConfirmButton: false,
      timer: 2000,
    });
    name.value = "";
    email.value = "";
    return true;
  }
}

const hamburger = document.querySelector(".hamburger");
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navBar.classList.toggle("hidden");
});


