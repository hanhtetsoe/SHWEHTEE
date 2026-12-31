/* ====== CHANGE YOUR YEARS, TEXT AND PHOTOS HERE ====== */
{
  // Put 2014.jpg ... 2018.jpg in your images folder.
  // This photo shows while a year has no photo yet.
  const PHOTO = "../../images/history.png";

  // These texts are EXAMPLES. Write your own story and use your own photos.
  const MILESTONES = [
    { year: "Our Home", tag: "Facility", label: "Our facility", title: "Built for big jobs",
      text: "Our spacious facility brings production and delivery together in one place.",
      photo: "../../images/mileone.jpg" },
    { year: "Our People", tag: "Team", label: "Our team", title: "Skilled hands, careful work",
      text: "Our finishing team folds, checks and packs each order with care.",
      photo: "../../images/miletwo.jpg" },
    { year: "Technology", tag: "Machines", label: "Our presses", title: "Power behind every print",
      text: "Our multi-colour offset press delivers rich colour across large print runs.",
      photo: "../../images/milethree.jpg" },
    { year: "Quality", tag: "Control", label: "Quality control", title: "Checked at every step",
      text: "Our operators closely monitor colour and detail while the press runs.",
      photo: "../../images/milefour.jpg" },
    { year: "Service", tag: "Support", label: "Customer care", title: "Working closely with you",
      text: "Our team reviews every job carefully, from first proof to final order.",
      photo: "../../images/milefive.jpg" }
  ];

  const root = document.getElementById("milestones");
  const $ = (selector) => root.querySelector(selector);
  const two = (n) => String(n).padStart(2, "0");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timing = { duration: calm ? 1 : 800, easing: "cubic-bezier(.7,0,.2,1)" };
  let current = 0;

  // timeline years
  const yearButtons = MILESTONES.map((item, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = item.year;
    button.style.left = "calc(var(--ms-gap) * " + i + ")";
    button.addEventListener("click", () => show(i));
    $(".ms-years").appendChild(button);
    return button;
  });
  $(".ms-ticks").style.width = "calc(var(--ms-gap) * " + (MILESTONES.length + 1) + ")";

  // the old year rolls out and the new year rolls in
  function rollYear(text, direction) {
    const box = $(".ms-year");
    while (box.children.length > 1) box.firstElementChild.remove();
    const old = box.firstElementChild;
    const next = document.createElement("span");
    next.textContent = text;
    box.appendChild(next);
    if (!old) return;
    if (!direction) return old.remove();
    next.animate([{ transform: "translateY(" + 100 * direction + "%)" }, { transform: "translateY(0)" }], timing);
    old.animate([{ transform: "translateY(0)" }, { transform: "translateY(" + -100 * direction + "%)" }],
      { ...timing, fill: "forwards" }).onfinish = () => old.remove();
  }

  // the new photo fades in over the old photo
  function fadePhoto(item, direction) {
    const frame = $(".ms-photo");
    while (frame.children.length > 1) frame.firstElementChild.remove();
    const old = frame.firstElementChild;
    const img = document.createElement("img");
    img.onerror = () => { img.onerror = null; img.src = PHOTO; };
    img.src = item.photo;
    img.alt = item.year + " " + item.label;
    frame.appendChild(img);
    if (!old) return;
    if (!direction) return old.remove();
    img.animate([{ opacity: 0 }, { opacity: 1 }], timing).onfinish = () => old.remove();
  }

  function show(index) {
    const target = Math.max(0, Math.min(index, MILESTONES.length - 1));
    const direction = Math.sign(target - current);
    current = target;
    const item = MILESTONES[current];

    rollYear(item.year, direction);
    fadePhoto(item, direction);
    $(".ms-tag span").textContent = two(current + 1);
    $(".ms-tag b").textContent = item.tag;
    $(".ms-title").textContent = item.title;
    $(".ms-desc").textContent = item.text;
    $(".ms-count").textContent = two(current + 1) + " / " + two(MILESTONES.length);
    $(".ms-prev").disabled = current === 0;
    $(".ms-next").disabled = current === MILESTONES.length - 1;

    // slide the timeline
    $(".ms-strip").style.transform = "translateX(calc(var(--ms-gap) * " + -current + "))";
    $(".ms-fill").style.width = "calc(var(--ms-gap) * " + current + ")";
    yearButtons.forEach((b, i) => b.classList.toggle("is-active", i === current));

    if (direction) {
      const text = $(".ms-text");
      text.classList.remove("ms-fade");
      void text.offsetWidth; // restart the animation
      text.classList.add("ms-fade");
    }
  }

  $(".ms-prev").addEventListener("click", () => show(current - 1));
  $(".ms-next").addEventListener("click", () => show(current + 1));

  // click the lines or circle area at the bottom: go to the nearest year
  $(".ms-timeline").addEventListener("click", (event) => {
    if (event.target.closest("button")) return; // the year buttons work by themselves
    const box = event.currentTarget.getBoundingClientRect();
    const gap = yearButtons[1].offsetLeft - yearButtons[0].offsetLeft;
    const steps = Math.round((event.clientX - box.left - box.width / 2) / gap);
    show(current + steps);
  });

  // cross button: close the section and go back to the top
  function close() {
    root.hidden = true;
    const openButton = document.getElementById("hs-more");
    openButton.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  $(".ms-close").addEventListener("click", close);

  // keyboard left / right
  root.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });

  // "To Know More" button opens this section under the history part
  document.getElementById("hs-more").addEventListener("click", () => {
    root.hidden = false;
    root.scrollIntoView({ behavior: "smooth" });
  });

  show(0);
}