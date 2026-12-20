/* ==========================================================================
   StoryNest – Where Every Story Begins
   Vanilla JavaScript for Navigation, Story Filtering, Reader Modal & Form
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  /* ------------------------------------------------------------------------
     1. STORY DATA FOR THE "READ MORE" MODAL
     ------------------------------------------------------------------------ */
  const storiesData = [
    {
      id: "luna",
      title: "Luna and the Lantern Moon",
      meta: "Fairy Tales · Ages 4–7 · 5 min read",
      paragraphs: [
        "High in the Silver Pine Woods, every winter solstice began with the Lighting of the Moss Lanterns. Yet when evening arrived, a playful gust of frost swept through the branches and blew out every tiny flame.",
        "Little Luna, a snowy owl wearing her grandmother's lavender knit scarf, fluttered bravely above the treetops. She soared past drifting violet clouds until she reached the glowing crescent moon.",
        "\"Excuse me, Moon,\" whispered Luna politely. \"Our forest is too dark for the woodland families to gather.\" The Moon smiled warmly, dipped a silver feather into its golden glow, and gifted Luna a spark of starlight.",
        "As Luna glided back home, each lantern she brushed burst softly into warm amber light, turning the snowy woods into a shimmering tapestry of friendship."
      ],
      moral: "Even the smallest traveler can brighten an entire community with a little courage and kindness."
    },
    {
      id: "skyship",
      title: "The Skyship of Whispering Clouds",
      meta: "Adventure · Ages 6–9 · 7 min read",
      paragraphs: [
        "At the edge of Nimbus Valley, siblings Leo and Mira spent all summer stitching together patchwork sails out of pink linen and sky-blue canvas. When the morning breeze rose, their wooden boat—The Sky Rover—lifted gently off the meadow.",
        "\"Hold tight to the compass!\" Mira laughed as they glided past waterfalls tumbling off floating islands. High above the clouds, they met a flock of migrating cranes whose usual resting perch had drifted away in a storm.",
        "Working together, Leo steered the rudder while Mira tossed rope lines to guide the birds safely to a sunny plateau. In return, the cranes gifted them a map drawn in shimmering silver feathers.",
        "By sunset, the Sky Rover returned gently to the valley, proving that the best adventures are the ones where we lend a helping hand along the way."
      ],
      moral: "Teamwork and curiosity turn big dreams into unforgettable journeys."
    },
    {
      id: "garden",
      title: "Barnaby's Lavender Glasshouse",
      meta: "Educational · Ages 5–8 · 6 min read",
      paragraphs: [
        "Every morning at sunrise, Barnaby the hedgehog slipped on his tiny rain boots and unlocked the sunlit glasshouse at the end of Pebble Lane. Inside, rows of lavender buds slept quietly beneath warm soil.",
        "\"Why aren't the flowers blooming yet?\" asked a passing sparrow. Barnaby gently showed her the three secrets every seed needs: fresh water from his copper watering can, golden sunlight through the tall windows, and patient time.",
        "Soon, tiny green shoots stretched upward, followed by fragrant purple blossoms. Golden butterflies fluttered inside to sip sweet nectar, carrying pollen from flower to flower so new seeds could grow.",
        "By afternoon, the glasshouse hummed with happy wings—teaching everyone in the meadow how plants and pollinators care for one another."
      ],
      moral: "Patience, care, and understanding nature help small beginnings bloom into wonderful things."
    },
    {
      id: "compass",
      title: "Maya and the Starlight Compass",
      meta: "Moral Stories · Ages 7–10 · 8 min read",
      paragraphs: [
        "Maya found the brass compass tucked inside an old travel satchel in her attic. Unlike ordinary compasses that always pointed north, its golden needle spun lazily until someone nearby needed help.",
        "One crisp autumn afternoon, the needle tugged Maya down a lavender hillside toward Rainbow Gorge. There, she discovered a baker's wagon stuck in soft mud before the village harvest festival.",
        "Instead of hurrying past to reach the overlook before sunset, Maya gathered flat river stones with two passing hikers to build a sturdy track under the wheels. Together, they rolled the wagon free.",
        "When Maya looked down at her compass again, it glowed brighter than ever—reminding her that true direction comes from choosing kindness."
      ],
      moral: "True treasure is found not in where we rush to, but in who we pause to help."
    },
    {
      id: "lullaby",
      title: "The Cloud Cub's Lullaby",
      meta: "Bedtime · Ages 3–6 · 4 min read",
      paragraphs: [
        "When twilight draped the valley in soft periwinkle blue, little Pippin the bear cub climbed onto his favorite fluffy cloud bed and pulled up his star-stitched lavender quilt.",
        "Beside him hung a warm amber lantern that swayed gently with the evening breeze. Down below, crickets tuned their tiny fiddles and fireflies blinked slow, sleepy rhythms across the meadow.",
        "\"Goodnight, tall pines,\" yawned Pippin. \"Goodnight, painted stars.\" Each whispered goodnight made the world grow quieter, softer, and wonderfully cozy.",
        "With a peaceful sigh, Pippin closed his eyes and drifted away on silver moonbeams until morning."
      ],
      moral: "A calm mind and a grateful goodnight make way for the sweetest dreams."
    },
    {
      id: "whale",
      title: "The Whispering Whale of Azure Bay",
      meta: "Children's · Ages 5–9 · 6 min read",
      paragraphs: [
        "At the foot of the lavender lighthouse lived Nora, who loved collecting smooth sea glass along the shore of Azure Bay. One quiet morning, a low, musical hum echoed across the calm blue tide.",
        "Swimming near the harbor buoys was a gentle blue whale tangled in an old drifting fishing net. Nora dashed back to the lighthouse and alerted the harbor keepers right away.",
        "Working carefully from two wooden rowboats, the crew freed the whale's fins while Nora sang softly to keep the giant traveler calm. With a joyful splash, the whale dove beneath the waves and answered with a bright, clear song.",
        "Ever since that morning, Nora knew that paying close attention—and speaking up when something matters—can protect the whole ocean."
      ],
      moral: "Every voice, no matter how young, has the power to care for our oceans and creatures."
    }
  ];

  /* ------------------------------------------------------------------------
     2. MOBILE HAMBURGER MENU
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  function setMobileMenuOpen(isOpen) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.hidden = !isOpen;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      const currentlyOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenuOpen(!currentlyOpen);
    });

    mobileLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setMobileMenuOpen(false);
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. ACTIVE NAVIGATION LINK ON SCROLL
     ------------------------------------------------------------------------ */
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  function updateActiveNavLink() {
    const scrollPos = window.scrollY + 120;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (link) {
          const matches = link.getAttribute("href") === "#" + id;
          link.classList.toggle("active", matches);
        });
      }
    });
  }

  window.addEventListener("scroll", updateActiveNavLink, { passive: true });
  updateActiveNavLink();

  /* ------------------------------------------------------------------------
     4. FEATURED STORIES CATEGORY FILTER & SERVICE CARD LINKS
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const storyCards = document.querySelectorAll(".story-card");
  const serviceCards = document.querySelectorAll(".service-card[data-filter-target]");

  function filterStories(selectedCategory) {
    // Update active button styling and ARIA state
    filterButtons.forEach(function (btn) {
      const isMatch = btn.getAttribute("data-category") === selectedCategory;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });

    // Show or hide story cards
    storyCards.forEach(function (card) {
      const cardCategory = card.getAttribute("data-category");
      const shouldShow = selectedCategory === "all" || cardCategory === selectedCategory;
      card.hidden = !shouldShow;
      if (shouldShow) {
        card.classList.add("is-visible");
      }
    });
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const category = btn.getAttribute("data-category") || "all";
      filterStories(category);
    });
  });

  // Clicking a Service card smoothly scrolls to Featured Stories & filters it
  serviceCards.forEach(function (card) {
    card.addEventListener("click", function () {
      const targetCategory = card.getAttribute("data-filter-target") || "all";
      filterStories(targetCategory);

      const storiesSection = document.getElementById("stories");
      if (storiesSection) {
        storiesSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. INTERACTIVE STORY READER MODAL ("Read More" BUTTONS)
     ------------------------------------------------------------------------ */
  const storyModal = document.getElementById("story-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalClose = document.getElementById("modal-close");
  const modalTitle = document.getElementById("modal-title");
  const modalMeta = document.getElementById("modal-meta");
  const modalBody = document.getElementById("modal-body");
  const modalMoral = document.getElementById("modal-moral");
  const modalPrev = document.getElementById("modal-prev");
  const modalNext = document.getElementById("modal-next");
  const readMoreButtons = document.querySelectorAll(".read-more-btn");

  let currentStoryIndex = 0;

  function renderModalStory(index) {
    const story = storiesData[index];
    if (!story || !modalTitle || !modalMeta || !modalBody || !modalMoral) return;

    currentStoryIndex = index;
    modalMeta.textContent = story.meta;
    modalTitle.textContent = story.title;
    modalMoral.textContent = story.moral;

    // Safely build paragraph elements without raw HTML injection
    modalBody.innerHTML = "";
    story.paragraphs.forEach(function (text) {
      const p = document.createElement("p");
      p.textContent = text;
      modalBody.appendChild(p);
    });
  }

  function openStoryModal(storyId) {
    const foundIndex = storiesData.findIndex(function (item) {
      return item.id === storyId;
    });
    if (foundIndex === -1 || !storyModal) return;

    renderModalStory(foundIndex);
    storyModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  }

  function closeStoryModal() {
    if (!storyModal) return;
    storyModal.hidden = true;
    document.body.style.overflow = "";
  }

  readMoreButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const storyId = button.getAttribute("data-story-id");
      if (storyId) {
        openStoryModal(storyId);
      }
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeStoryModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeStoryModal);

  if (modalPrev) {
    modalPrev.addEventListener("click", function () {
      const prevIndex = (currentStoryIndex - 1 + storiesData.length) % storiesData.length;
      renderModalStory(prevIndex);
    });
  }

  if (modalNext) {
    modalNext.addEventListener("click", function () {
      const nextIndex = (currentStoryIndex + 1) % storiesData.length;
      renderModalStory(nextIndex);
    });
  }

  // Close modal or mobile menu when pressing Escape
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (storyModal && !storyModal.hidden) {
        closeStoryModal();
      }
      if (mobileMenu && !mobileMenu.hidden) {
        setMobileMenuOpen(false);
      }
    }
  });

  /* ------------------------------------------------------------------------
     6. CONTACT FORM VALIDATION & EMAIL DELIVERY (saleemrahmeen5@gmail.com)
     ------------------------------------------------------------------------ */
  const OWNER_EMAIL = "saleemrahmeen5@gmail.com";
  const contactForm = document.getElementById("contact-form");
  const fullNameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");
  const submitBtn = document.getElementById("contact-submit-btn");
  const formSuccess = document.getElementById("form-success");
  const formSuccessText = document.getElementById("form-success-text");
  const formError = document.getElementById("form-error");
  const mailtoFallback = document.getElementById("mailto-fallback");

  function setFieldError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (errorEl) {
      errorEl.textContent = message;
    }
    if (input) {
      input.classList.toggle("input-invalid", Boolean(message));
    }
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  if (contactForm) {
    contactForm.addEventListener("submit", async function (event) {
      event.preventDefault();
      if (formSuccess) formSuccess.hidden = true;
      if (formError) formError.hidden = true;

      const fullName = fullNameInput ? fullNameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const subject = subjectInput ? subjectInput.value.trim() : "";
      const message = messageInput ? messageInput.value.trim() : "";

      let isValid = true;

      if (fullName.length < 2) {
        setFieldError(fullNameInput, "error-full-name", "Please enter your full name (at least 2 characters).");
        isValid = false;
      } else {
        setFieldError(fullNameInput, "error-full-name", "");
      }

      if (!isValidEmail(email)) {
        setFieldError(emailInput, "error-email", "Please enter a valid email address.");
        isValid = false;
      } else {
        setFieldError(emailInput, "error-email", "");
      }

      if (subject.length < 3) {
        setFieldError(subjectInput, "error-subject", "Please enter a short subject.");
        isValid = false;
      } else {
        setFieldError(subjectInput, "error-subject", "");
      }

      if (message.length < 10) {
        setFieldError(messageInput, "error-message", "Please write a message of at least 10 characters.");
        isValid = false;
      } else {
        setFieldError(messageInput, "error-message", "");
      }

      if (!isValid) return;

      // Prepare mailto fallback link in case the browser is offline or opened via file://
      if (mailtoFallback) {
        const mailSubject = encodeURIComponent("StoryNest: " + subject);
        const mailBody = encodeURIComponent(
          "Name: " + fullName + "\nEmail: " + email + "\n\nMessage:\n" + message
        );
        mailtoFallback.setAttribute("href", "mailto:" + OWNER_EMAIL + "?subject=" + mailSubject + "&body=" + mailBody);
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending Message...";
      }

      try {
        const response = await fetch("https://formsubmit.co/ajax/" + OWNER_EMAIL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            name: fullName,
            email: email,
            subject: subject,
            message: message,
            _subject: "StoryNest Contact: " + subject,
            _replyto: email,
            _template: "table"
          })
        });

        const result = await response.json();

        if (!response.ok || (result.success !== "true" && result.success !== true)) {
          throw new Error("Email service returned an error.");
        }

        if (formSuccess && formSuccessText) {
          formSuccessText.textContent = "Thank you, " + fullName + "! Your message has been sent to " + OWNER_EMAIL + ".";
          formSuccess.hidden = false;
        }
        contactForm.reset();
      } catch (err) {
        if (formError) {
          formError.hidden = false;
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send Message";
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. SUBTLE SCROLL REVEAL ANIMATION
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }
});
