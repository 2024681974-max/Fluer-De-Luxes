
document.addEventListener("DOMContentLoaded", function () {

    /* =================================
       1. FLOWER SEARCH AND FILTER
    ================================= */

    const searchInput = document.querySelector(".search");
    const flowerCards = document.querySelectorAll(".flower");
    const filterButtons = document.querySelectorAll(".filters button");
    const noFlowers = document.querySelector("#noFlowers");

    let selectedCategory = "all";

    function filterFlowers() {
        const searchText = searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

        let visibleCount = 0;

        flowerCards.forEach(function (flower) {
            const category = (
                flower.dataset.category || ""
            ).toLowerCase();

            const text = flower.textContent.toLowerCase();

            const matchesSearch = text.includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                category === selectedCategory;

            const show = matchesSearch && matchesCategory;

            flower.hidden = !show;

            if (show) visibleCount++;
        });

        if (noFlowers) {
            noFlowers.hidden = visibleCount > 0;
        }
    }

    if (searchInput) {
        searchInput.addEventListener("input", filterFlowers);
    }

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            selectedCategory = (
                button.dataset.filter || "all"
            ).toLowerCase();

            filterButtons.forEach(function (item) {
                item.classList.remove("selected");
                item.setAttribute("aria-pressed", "false");
            });

            button.classList.add("selected");
            button.setAttribute("aria-pressed", "true");

            filterFlowers();
        });
    });


    /* =================================
       2. GALLERY FULLSCREEN PREVIEW
    ================================= */

    const galleryItems = document.querySelectorAll(".gallery-item");
    const lightbox = document.querySelector(".lightbox");
    const largeImage = document.querySelector("#largeImage");
    const imageCaption = document.querySelector("#imageCaption");
    const closeButton = document.querySelector(".close-lightbox");

    let previousFocus = null;

    function openGallery(item) {
        if (!lightbox || !largeImage) return;

        const thumbnail = item.querySelector("img");

        if (!thumbnail) return;

        previousFocus = document.activeElement;

        const imageSource =
            item.dataset.image ||
            thumbnail.dataset.full ||
            thumbnail.src;

        const caption =
            item.dataset.caption ||
            item.querySelector("span")?.textContent ||
            thumbnail.alt ||
            "";

        largeImage.src = imageSource;
        largeImage.alt = caption;

        if (imageCaption) {
            imageCaption.textContent = caption;
        }

        lightbox.hidden = false;
        document.body.style.overflow = "hidden";

        if (closeButton) closeButton.focus();
    }

    function closeGallery() {
        if (!lightbox) return;

        lightbox.hidden = true;
        document.body.style.overflow = "";

        if (largeImage) {
            largeImage.removeAttribute("src");
        }

        if (previousFocus) previousFocus.focus();
    }

    galleryItems.forEach(function (item) {
        item.addEventListener("click", function () {
            openGallery(item);
        });
    });

    if (closeButton) {
        closeButton.addEventListener("click", closeGallery);
    }

    if (lightbox) {
        lightbox.addEventListener("click", function (event) {
            if (event.target === lightbox) {
                closeGallery();
            }
        });
    }

    document.addEventListener("keydown", function (event) {
        if (
            event.key === "Escape" &&
            lightbox &&
            !lightbox.hidden
        ) {
            closeGallery();
        }
    });


    /* =================================
       3. CONTACT FORM
    ================================= */

    const contactForm = document.querySelector(".form-panel form");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const formData = new FormData(contactForm);

            const name = String(
                formData.get("name") || ""
            ).trim();

            const email = String(
                formData.get("email") || ""
            ).trim();

            const subject = String(
                formData.get("subject") || "Website Enquiry"
            ).trim();

            const message = String(
                formData.get("message") || ""
            ).trim();

            if (!name || !email || !message) {
                alert("Please complete your name, email and message.");
                return;
            }

            const emailSubject = encodeURIComponent(
                "Fleur de Luxe - " + subject
            );

            const emailBody = encodeURIComponent(
                "Hello Fleur de Luxe,\n\n" +
                "Name: " + name + "\n" +
                "Email: " + email + "\n\n" +
                "Message:\n" + message + "\n\n" +
                "Thank you."
            );

            const emailLink =
                "mailto:fleurdeluxe@gmail.com" +
                "?subject=" + emailSubject +
                "&body=" + emailBody;

            window.location.href = emailLink;
        });
    }


    /* =================================
       4. AUTOMATIC FOOTER YEAR
    ================================= */

    document.querySelectorAll(".current-year").forEach(
        function (element) {
            element.textContent = new Date().getFullYear();
        }
    );


    /* =================================
       5. SHOPPING CART COUNTER
    ================================= */

    const CART_KEY = "fleurDeLuxeCart";

    function getShoppingCart() {

        try {

            const savedCart = JSON.parse(
                localStorage.getItem(CART_KEY) || "[]"
            );

            return Array.isArray(savedCart)
                ? savedCart
                : [];

        } catch (error) {

            return [];

        }

    }

    function updateShoppingCartCount() {

        const cart = getShoppingCart();

        const totalQuantity = cart.reduce(
            function (total, item) {

                const quantity = Number(
                    item?.quantity || 0
                );

                return total + (
                    Number.isInteger(quantity) &&
                    quantity > 0
                        ? quantity
                        : 0
                );

            }, 0
        );

        const cartLinks = document.querySelectorAll(
            'nav a[href="cart.html"]'
        );

        cartLinks.forEach(function (link) {

            const counter = link.querySelector(
                "#cart-count, .cart-count"
            );

            if (counter) {

                counter.textContent = totalQuantity;

            } else {

                link.textContent =
                    "CART (" + totalQuantity + ")";

            }

        });

    }

    /* DISPLAY CART COUNT WHEN PAGE LOADS */

    updateShoppingCartCount();

    /* UPDATE CART COUNT WHEN RETURNING TO PAGE */

    window.addEventListener(
        "pageshow",
        updateShoppingCartCount
    );

    /* UPDATE CART COUNT ACROSS BROWSER TABS */

    window.addEventListener("storage", function (event) {

        if (
            event.key === CART_KEY ||
            event.key === null
        ) {

            updateShoppingCartCount();

        }

    });


    /* =================================
       6. AUTOMATIC ORDER ENQUIRY
    ================================= */

    const urlParams = new URLSearchParams(
        window.location.search
    );

    const isCheckout =
        urlParams.get("checkout") === "1";

    if (isCheckout) {

        let orderDetails = "";

        try {

            orderDetails = sessionStorage.getItem(
                "fleurDeLuxeOrder"
            ) || "";

        } catch (error) {

            console.warn(
                "Unable to retrieve order details."
            );

        }

        if (orderDetails) {

            const subjectField = document.querySelector(
                '#subject, [name="subject"]'
            );

            const messageField = document.querySelector(
                '#message, textarea[name="message"]'
            );

            /* AUTOMATICALLY FILL SUBJECT */

            if (subjectField) {

                if (subjectField.tagName === "SELECT") {

                    let orderOption = Array.from(
                        subjectField.options
                    ).find(function (option) {

                        return option.value === "Bouquet Order Enquiry";

                    });

                    if (!orderOption) {

                        orderOption = document.createElement(
                            "option"
                        );

                        orderOption.value =
                            "Bouquet Order Enquiry";

                        orderOption.textContent =
                            "Bouquet Order Enquiry";

                        subjectField.appendChild(
                            orderOption
                        );

                    }

                }

                subjectField.value =
                    "Bouquet Order Enquiry";

            }

            /* AUTOMATICALLY FILL ORDER MESSAGE */

            if (messageField) {

                messageField.value = orderDetails;

                /* EXPAND MESSAGE BOX */

                messageField.style.minHeight = "280px";

                /* SCROLL TO CONTACT FORM */

                const formContainer =
                    messageField.closest("form");

                if (formContainer) {

                    const reduceMotion = window.matchMedia(
                        "(prefers-reduced-motion: reduce)"
                    ).matches;

                    formContainer.scrollIntoView({

                        behavior: reduceMotion
                            ? "auto"
                            : "smooth",

                        block: "start"

                    });

                }

            }

        }

    }


    /* =================================
       END OF FLEUR DE LUXE JAVASCRIPT
    ================================= */

});
