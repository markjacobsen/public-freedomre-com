function getSoldPhoto() {
  const photos = [
    "/sold/Front-Sold-1.jpg",
    "/sold/Front-Sold-2.jpg",
    "/sold/Front-Sold-3.jpg",
    "/sold/Front-Sold-4.jpg",
    "/sold/Front-Sold-5.jpg",
    "/sold/Front-Sold-6.jpg",
    "/sold/Front-Sold-7.jpg",
    "/sold/Front-Sold-8.jpg",
    "/sold/Front-Sold-9.jpg",
    "/sold/Front-Sold-10.jpg",
    "/sold/Front-Sold-11.jpg",
    "/sold/Front-Sold-12.jpg",
    "/sold/Front-Sold-13.jpg",
    "/sold/Front-Sold-14.jpg",
    "/sold/Front-Sold-15.jpg",
    "/sold/Front-Sold-16.jpg"
  ];

  const randomIndex = Math.floor(Math.random() * photos.length);
  return photos[randomIndex];
}

document.addEventListener("DOMContentLoaded", function () {
  const homeItem = Array.from(
    document.querySelectorAll(".navbar-nav > li.dropdown")
  ).find(function (item) {
    const link = item.querySelector(":scope > a");
    return link && link.textContent.trim().replace(/\s+/g, " ") === "Home";
  });

  if (!homeItem) {
    return;
  }

  const homeLink = homeItem.querySelector(":scope > a");
  const submenuToggle = document.createElement("button");

  homeLink.href = "/";
  homeLink.classList.add("menu-parent-link");
  homeLink.classList.remove("dropdown-toggle");
  homeLink.removeAttribute("data-toggle");
  homeLink.removeAttribute("aria-haspopup");
  homeLink.removeAttribute("aria-expanded");
  homeLink.querySelectorAll(".caret").forEach(function (caret) {
    caret.remove();
  });

  submenuToggle.type = "button";
  submenuToggle.className = "menu-submenu-toggle dropdown-toggle";
  submenuToggle.setAttribute("data-toggle", "dropdown");
  submenuToggle.setAttribute("aria-haspopup", "true");
  submenuToggle.setAttribute("aria-expanded", "false");
  submenuToggle.setAttribute("aria-label", "Show Home submenu");
  submenuToggle.innerHTML = '<span class="caret" aria-hidden="true"></span>';

  homeLink.insertAdjacentElement("afterend", submenuToggle);
});

function getTestimonial() {
  const testimonials = [
    "Mark was an amazing Realtor! He went above and beyond to help me sell my house in one week, and made the whole process so worry free and simple! This summer was so busy, and Mark helped me through this process, and kept me in the loop every step of the way. He kept me updated on progress, reminded me when I had deadlines coming up, and even helped me to close on my place remotely, since it was easier for me. He is a great Realtor, and I would 100% recommend him to anyone else selling in Lansing!!",
    "Thank you Mark Jacobsen for all the guidance. We are so appreciative!",
    "First home purchase in the books! Big thanks to Mark Jacobsen for all his help throughout the whole process.",
    "Yayyy!!! How exciting! Thank you so much for everything, Mark! You have helped out so much, and made this process so easy!!",
    "Mark did a great job helping us purchase land we wanted. It was a difficult negotiation with a seller that didn't seem to want to sell at a reasonable price. They wanted far above the appraised value but with Mark's help we got thru it and were able to get the property we wanted. Thanks Mark!",
    "Mark did a great job selling our home and and helping us find an even better place! His communication was prompt and perseverance greatly appreciated.",
    "Mark was so professional and knowledgeable! He was quick to respond to our many questions and gave us great advice. Our property sold very quickly and we were able to get more than we had hoped for. I would highly recommend Mark to anyone buying or selling a home!",
    "It was a great experience and we will recommend you to others for sure! This was a big day for us and you were a big part of it. Thank you for your work.",
    "Mark is a great agent to work with. He spends the time you need to ensure your purchase is right for you.",
    "We couldn't have asked for a better experience! Our property sold quickly at full asking price. I highly recommend Mark to anyone buying or selling a home!",
    "We had a wonderful experience with Mark Jacobsen! He was able to provide us with great advice and he helped us sell our property quickly! My husband and I are so grateful that we had Mark to help us through the whole process from beginning to end. He was always very quick to respond to our many questions. He went above and beyond, even working late at night to be sure we got the best deal possible.",
    "Mark really helped us get the property we wanted. It was a difficult negotiation with the seller but Mark hung in there and guided us thru getting to closing.",
    "If you aren't using Mark Jacobsen as a Realtor, you’re using the wrong Realtor! On closing day, my husband was so sick he couldn't even get out of bed. Mark went above and beyond by having a notary sent to our house to get the paperwork signed AND Mark personally delivered groceries to help him feel better and to welcome us to our new home. Please give Mark a call if you’re thinking about buying/selling!! You won't be disappointed!!",
    "A HUGE thanks to Mark Jacobsen. I don't know the word that combines friend and Realtor, but that's who he is. He was amazing in our crazy adventure and made it so that two very busy working parents could sell and buy. He was responsive and went above and beyond, taking care of everything we needed. Mark uses technology to connect us together so we don't miss a beat. From list to sold to purchase to move in, he was there. If you need someone to help you along, Mark is the one to call.",
    "I was really dreading having to sell my dad's house and property. I had received some positive feedback from a trusted friend who had been working with Mark and spoke very highly of his recommendations on how best to prepare his house to maximize its marketability. I was hesitant to contact him as he wasn't located in my community, but I also personally knew him and wanted to work with someone I could trust and had good integrity to give me honest feedback. The process went very smoothly, and miraculously, he sold both of them in about a months time. I have never been more relieved!!! So if you are looking for a down-to-earth person to walk you through what can seem like a completely overwhelming process, I would highly recommend you give Mark a call.",
    "Mark was helping me out during the negotiation phase and easily save me several thousands. I understand the home buying is a long process but Mark followed every event and answered anything I asked. He even follows up after closing to make sure the new home is set up perfectly. Highly recommend.",
    "The whole selling process with Mark was seamless and easy. He is knowledgeable and patient. He is a great Realtor to work with.",
    "Mark was very quick to get things going with our sale. He had a great photographer to show the beauty of our home. The rest of the process was just as professional. Throughout our sale, he was very easy to communicate with. He was quick in providing answers to our questions.",
    "The entire process of selling our home was professional, stress free (as much as selling a house can be), and efficient. Mark was very easy to communicate with, and got answers to all our questions.",
    "Mark was exceptional, he was always quick to get us into look at homes, and answered any question along the way.",
    "I highly recommend Mark to help you buy or sell your home. He was always available and kept us updated on new listings. He walked us though the process with ease.",
    "Mark was a great Realtor and a great guy. Even with buying a house during a pandemic, he made the process enjoyable!",
    "Mark was very helpful throughout the entire process. As a first time home buyer he made things easy and offered advice when needed. He listened to what I wanted most and ultimately found the home I purchased.",
    "Mark was awesome when helping me purchase my first home! He explained the whole process and made everything very simple for me. Whenever I had a question, he was always quick to respond. I was very thankful to have picked him as my Realtor and would never go anywhere else!",
    "We enjoyed the process of purchasing a house with Mark. We sent him on an adventure all over the greater Lansing area, and he was always prompt, and always ready to explore options with us, whether in Portland, Saint Johns, Okemos, or Howell – even all on the same day! After a small number of showings, Mark clued in on what we were interested in, and it felt like he could tell what we were thinking about each house before we discussed at the end of each showing. Our great experience continued once we were under contract, with Mark guiding us through each step of the process and offering insight with respect to opportunities for negotiation and how the real estate market operates. We especially appreciated how much of the purchase process we could complete online, avoiding exposure during the coronavirus pandemic. We will happily recommend Mark to any of our friends in need of a real estate agent.",
    "Mark is amazing! He was very patient with me. Mark was helpful in finding some homes in my price range. Also very helpful in getting me a great lender with a good interest rate! Mark will be a wonderful Realtor for your next home.",
    "Selling my previous house with Mark was even easier than purchasing my current one. Once I had cleaned the house, Mark and I had a quick chat about list price and timing, and he took over from there; I barely had to do a thing until we sat down to go over offers and select a buyer. The experience was smooth and low-effort.",
    "Mark has been a tremendous help in selling 2 homes for us. We have had great experiences with Mark and will definitely use him again.",
    "This was my second time working with Mark. The first time he helped me purchase a home and this time sell it. He is fantastic! Really helpful, responsive, and stayed on top of any kinks along the way. I definitely recommend Mark!",
    "We've bought and sold two houses with Mark and he was great to work with both times. Very professional and great communication. We will definitely continue to work with him in the future and recommend him to others too!",
    "Mark was an amazing real estate agent for me. He went above and beyond while helping me find a house and I would use him again in an instant. He really cares about his clients wants and needs."
  ];

  const randomIndex = Math.floor(Math.random() * testimonials.length);
  return testimonials[randomIndex];
}


