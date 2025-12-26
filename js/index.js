/* ====================start============================ */
/* ====================lazy loading===================== */

(function () {

    var testLink = document.createElement("link")
    var supportList = testLink.relList

    if (supportList && supportList.supports && supportList.supports("modulepreload")) {
        return
    }

    var preloadLinks = document.querySelectorAll('link[rel="modulepreload"]')

    for (var i = 0; i < preloadLinks.length; i++) {
        loadModuleFile(preloadLinks[i])
    }

    var observer = new MutationObserver(function (mutations) {
        for (var m = 0; m < mutations.length; m++) {
            var nodes = mutations[m].addedNodes
            for (var n = 0; n < nodes.length; n++) {
                if (nodes[n].tagName === "LINK" && nodes[n].rel === "modulepreload") {
                    loadModuleFile(nodes[n])
                }
            }
        }
    })

    observer.observe(document, {
        childList: true,
        subtree: true
    })

    function loadModuleFile(link) {
        if (link.loadedAlready) {
            return
        }

        link.loadedAlready = true

        fetch(link.href, {
            integrity: link.integrity || "",
            referrerPolicy: link.referrerPolicy || "",
            credentials: link.crossOrigin === "use-credentials"
                ? "include"
                : link.crossOrigin === "anonymous"
                ? "omit"
                : "same-origin"
        })
    }

})()

/* ====================debounce using (#AI#)=====================*/

function debounceFunction(func, delayTime) {

    var timeoutId = null

    return function () {

        var context = this
        var args = arguments

        clearTimeout(timeoutId)

        timeoutId = setTimeout(function () {
            func.apply(context, args)
        }, delayTime)

    }
}

/* =====================mobile navigation==================== */

function setupMobileNavigationMenu() {

    var navLinksContainer = document.querySelector(".nav-links")
    var headerContainer = document.querySelector("#header .container")

    if (navLinksContainer === null || headerContainer === null) {
        return
    }

    var mobileButton = document.createElement("button")
    mobileButton.className = "mobile-menu-btn lg:hidden text-2xl text-slate-900 dark:text-white"
    mobileButton.innerHTML = '<i class="fa-solid fa-bars"></i>'

    headerContainer.appendChild(mobileButton)

    mobileButton.addEventListener("click", function () {

        var menuIsOpen = navLinksContainer.classList.contains("active")

        if (menuIsOpen) {
            navLinksContainer.classList.remove("active")
            mobileButton.innerHTML = '<i class="fa-solid fa-bars"></i>'
        } else {
            navLinksContainer.classList.add("active")
            mobileButton.innerHTML = '<i class="fa-solid fa-times"></i>'
        }

    })

    var navLinks = navLinksContainer.querySelectorAll("a")

    for (var i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener("click", function () {
            navLinksContainer.classList.remove("active")
            mobileButton.innerHTML = '<i class="fa-solid fa-bars"></i>'
        })
    }
}

/* ===================scroll spy====================== */

function setupScrollSpyNavigation() {

    var sections = document.querySelectorAll("section[id]")
    var navLinks = document.querySelectorAll('.nav-links a[href^="#"]')

    function updateActiveSection() {

        var currentSectionId = ""

        for (var i = 0; i < sections.length; i++) {
            if (window.scrollY >= sections[i].offsetTop - 120) {
                currentSectionId = sections[i].id
            }
        }

        for (var j = 0; j < navLinks.length; j++) {
            var link = navLinks[j]
            var href = link.getAttribute("href")

            if (href === "#" + currentSectionId) {
                link.classList.add("active")
            } else {
                link.classList.remove("active")
            }
        }
    }

    window.addEventListener("scroll", debounceFunction(updateActiveSection, 50))
    updateActiveSection()
}

/* ===================sidebar====================== */

function setupSettingsSidebarPanel() {

    var sidebar = document.getElementById("settings-sidebar")
    var openButton = document.getElementById("settings-toggle")
    var closeButton = document.getElementById("close-settings")
    var resetButton = document.getElementById("reset-settings")

    if (sidebar === null || openButton === null) {
        return
    }

    function openSidebarPanel() {
        sidebar.classList.remove("translate-x-full")
        openButton.style.right = "20rem"
    }

    function closeSidebarPanel() {
        sidebar.classList.add("translate-x-full")
        openButton.style.right = "0"
    }

    openButton.addEventListener("click", function (event) {
        event.stopPropagation()
        openSidebarPanel()
    })

    if (closeButton !== null) {
        closeButton.addEventListener("click", function () {
            closeSidebarPanel()
        })
    }

    document.addEventListener("click", function (event) {

        var clickedInsideSidebar = sidebar.contains(event.target)
        var clickedOpenButton = openButton.contains(event.target)
        var sidebarIsOpen = !sidebar.classList.contains("translate-x-full")

        if (!clickedInsideSidebar && !clickedOpenButton && sidebarIsOpen) {
            closeSidebarPanel()
        }
    })

    setupFontSelection()
    setupColorThemes()
    setupResetSettings(resetButton)
}

/* ====================fonts===================== */

function setupFontSelection() {

    var fontOptions = document.querySelectorAll(".font-option")

    function applyFont(fontName) {

        document.body.classList.remove("font-alexandria")
        document.body.classList.remove("font-tajawal")
        document.body.classList.remove("font-cairo")

        document.body.classList.add("font-" + fontName)

        localStorage.setItem("selectedFontName", fontName)

        for (var i = 0; i < fontOptions.length; i++) {
            var option = fontOptions[i]

            if (option.getAttribute("data-font") === fontName) {
                option.classList.add("active")
            } else {
                option.classList.remove("active")
            }
        }
    }

    for (var i = 0; i < fontOptions.length; i++) {
        fontOptions[i].addEventListener("click", function () {
            var chosenFont = this.getAttribute("data-font")
            applyFont(chosenFont)
        })
    }

    var savedFont = localStorage.getItem("selectedFontName")

    if (savedFont === null) {
        applyFont("tajawal")
    } else {
        applyFont(savedFont)
    }
}

/* ====================colors===================== */

function setupColorThemes() {

    var colorsGrid = document.getElementById("theme-colors-grid")

    if (colorsGrid === null) {
        return
    }

    var themes = [
        { primary: "#6366f1", secondary: "#8b5cf6", accent: "#a855f7" },
        { primary: "#ec4899", secondary: "#f97316", accent: "#fb923c" },
        { primary: "#10b981", secondary: "#059669", accent: "#34d399" },
        { primary: "#3b82f6", secondary: "#06b6d4", accent: "#22d3ee" }
    ]

    colorsGrid.innerHTML = ""

    for (var i = 0; i < themes.length; i++) {

        var btn = document.createElement("button")
        btn.className = "w-12 h-12 rounded-full border"
        btn.style.background =
            "linear-gradient(135deg," +
            themes[i].primary +
            "," +
            themes[i].secondary +
            ")"

        btn.addEventListener("click", (function (theme) {
            return function () {
                document.documentElement.style.setProperty("--color-primary", theme.primary)
                document.documentElement.style.setProperty("--color-secondary", theme.secondary)
                document.documentElement.style.setProperty("--color-accent", theme.accent)

                localStorage.setItem("selectedColors", JSON.stringify(theme))
            }
        })(themes[i]))

        colorsGrid.appendChild(btn)
    }

    var savedColors = localStorage.getItem("selectedColors")
    if (savedColors !== null) {
        var parsed = JSON.parse(savedColors)
        document.documentElement.style.setProperty("--color-primary", parsed.primary)
        document.documentElement.style.setProperty("--color-secondary", parsed.secondary)
        document.documentElement.style.setProperty("--color-accent", parsed.accent)
    }
}

/* ===================rest====================== */

function setupResetSettings(button) {

    if (button === null) {
        return
    }

    button.addEventListener("click", function () {
        localStorage.clear()
        location.reload()
    })
}

/* ===================switch theme====================== */

function setupThemeToggleButton() {

    var toggleButton = document.getElementById("theme-toggle-button")
    var rootElement = document.documentElement

    if (toggleButton === null) {
        return
    }

    var savedTheme = localStorage.getItem("siteThemeMode")

    if (savedTheme === "light") {
        rootElement.classList.remove("dark")
    } else {
        rootElement.classList.add("dark")
    }

    toggleButton.addEventListener("click", function () {

        var isDarkNow = rootElement.classList.contains("dark")

        if (isDarkNow) {
            rootElement.classList.remove("dark")
            localStorage.setItem("siteThemeMode", "light")
        } else {
            rootElement.classList.add("dark")
            localStorage.setItem("siteThemeMode", "dark")
        }
    })
}



/* ===================testimonials carousel====================== */
function setupTestimonialsCarousel() {

    var carousel = document.getElementById("testimonials-carousel")
    var prevButton = document.getElementById("prev-testimonial")
    var nextButton = document.getElementById("next-testimonial")
    var cards = document.querySelectorAll(".testimonial-card")
    var indicators = document.querySelectorAll(".carousel-indicator")

    if (
        carousel === null ||
        prevButton === null ||
        nextButton === null ||
        cards.length === 0
    ) {
        return
    }

    var currentIndex = 0
    var totalCards = cards.length

    function getVisibleCount() {

        if (window.innerWidth < 640) {
            return 1
        }

        if (window.innerWidth < 1024) {
            return 2
        }

        return 3
    }

    var visibleCount = getVisibleCount()
    var maxIndex = totalCards - visibleCount

    function updateCarousel() {

        visibleCount = getVisibleCount()
        maxIndex = totalCards - visibleCount

        if (currentIndex > maxIndex) {
            currentIndex = maxIndex
        }

        if (currentIndex < 0) {
            currentIndex = 0
        }

        var translatePercent = (100 / visibleCount) * currentIndex

        carousel.style.transform = "translateX(" + translatePercent + "%)"

        for (var i = 0; i < indicators.length; i++) {

            if (i === currentIndex) {
                indicators[i].classList.add("active")
            } else {
                indicators[i].classList.remove("active")
            }
        }
    }

    nextButton.addEventListener("click", function () {

        if (currentIndex < maxIndex) {
            currentIndex = currentIndex + 1
        } else {
            currentIndex = 0
        }

        updateCarousel()
    })

    prevButton.addEventListener("click", function () {

        if (currentIndex > 0) {
            currentIndex = currentIndex - 1
        } else {
            currentIndex = maxIndex
        }

        updateCarousel()
    })

    for (var i = 0; i < indicators.length; i++) {

        (function (index) {

            indicators[index].addEventListener("click", function () {
                currentIndex = index
                updateCarousel()
            })

        })(i)
    }

    window.addEventListener("resize", function () {
        updateCarousel()
    })

    updateCarousel()
}

/* ===================success modal====================== */
document.addEventListener("DOMContentLoaded", function () {

    var form = document.querySelector("#contact form")
    var modal = document.getElementById("successModal")
    var closeBtn = document.getElementById("closeSuccessModal")

    if (form === null || modal === null) {
        return
    }

    form.addEventListener("submit", function (event) {

        event.preventDefault()

        modal.style.display = "flex"

        form.reset()
    })

    closeBtn.addEventListener("click", function () {
        modal.style.display = "none"
    })

})

/* ===================scroll to top button====================== */
function setupScrollToTopButton() {

    var scrollBtn = document.getElementById("scroll-to-top")

    if (scrollBtn === null) {
        return
    }

    window.addEventListener("scroll", debounceFunction(function () {

        if (window.scrollY > 300) {
            scrollBtn.classList.add("visible")
        } else {
            scrollBtn.classList.remove("visible")
        }

    }, 100))

    scrollBtn.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    })
}

document.addEventListener("DOMContentLoaded", function () {

    setupCustomSelects()

})

/* ====================select================== */

function setupCustomSelects() {

    var allSelects = document.querySelectorAll(".custom-select-wrapper")

    for (var i = 0; i < allSelects.length; i++) {

        (function () {

            var wrapper = allSelects[i]
            var selectBox = wrapper.querySelector(".custom-select")
            var optionsBox = wrapper.querySelector(".custom-options")
            var options = wrapper.querySelectorAll(".custom-option")
            var selectedText = wrapper.querySelector(".selected-text")
            var hiddenInput = wrapper.querySelector("input[type='hidden']")

            if (selectBox === null || optionsBox === null) {
                return
            }

            selectBox.addEventListener("click", function (event) {

                event.stopPropagation()

                if (optionsBox.classList.contains("show")) {
                    optionsBox.classList.remove("show")
                } else {
                    closeAllSelects()
                    optionsBox.classList.add("show")
                }

            })

          
            for (var j = 0; j < options.length; j++) {

                options[j].addEventListener("click", function (event) {

                    event.stopPropagation()

                    var value = this.textContent

                    selectedText.textContent = value

                    if (hiddenInput !== null) {
                        hiddenInput.value = value
                    }

                    optionsBox.classList.remove("show")

                })

            }

        })()

    }

    document.addEventListener("click", function () {
        closeAllSelects()
    })
}

/* ===================close all selects======================*/

function closeAllSelects() {

    var allOptions = document.querySelectorAll(".custom-options")

    for (var i = 0; i < allOptions.length; i++) {
        allOptions[i].classList.remove("show")
    }
}

/* ===================mail to======================*/
document.getElementById("contactForm").addEventListener("submit", function (event) {

    event.preventDefault()

    var name = document.getElementById("name").value
    var email = document.getElementById("email").value
    var projectType = document.getElementById("projectType").value
    var budget = document.getElementById("budget").value
    var message = document.getElementById("message").value

    var mailToAddress = "yousefshalabi302@gmail.com"

    var subject = "رسالة جديدة من الموقع"

    var body =
        "الاسم: " + name + "\n\n" +
        "البريد الإلكتروني: " + email + "\n\n" +
        "نوع المشروع: " + projectType + "\n\n" +
        "الميزانية: " + budget + "\n\n" +
        "الرسالة:\n" + message

    var mailtoLink =
        "mailto:" + mailToAddress +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body)

    window.location.href = mailtoLink

})

/* ===================initialize====================== */

document.addEventListener("DOMContentLoaded", function () {

    setupMobileNavigationMenu()
    setupScrollSpyNavigation()
    setupSettingsSidebarPanel()
    setupThemeToggleButton()
    setupScrollToTopButton()
    setupTestimonialsCarousel()
    console.log("website loaded successfully")
})
/* ===================End====================== */