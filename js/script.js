const upcomingHolidays = [
    { date: "04-Mar-2026", day: "Wednesday", name: "Holi" },
    { date: "03-Apr-2026", day: "Friday", name: "Good Friday" },
    { date: "27-May-2026", day: "Wednesday", name: "Eid-Ul-Zuha" },
    { date: "24-Jun-2026", day: "Wednesday", name: "Summer Break - 2026" },
    { date: "25-Jun-2026", day: "Thursday", name: "Summer Break - 2026" },
    { date: "26-Jun-2026", day: "Friday", name: "Summer Break - 2026" },
    { date: "28-Aug-2026", day: "Friday", name: "Raksha Bandhan" },
    { date: "02-Oct-2026", day: "Friday", name: "Gandhi Jayanti (National Holiday)" },
    { date: "20-Oct-2026", day: "Tuesday", name: "Dussehra" },
    { date: "09-Nov-2026", day: "Monday", name: "Diwali" },
    { date: "24-Nov-2026", day: "Tuesday", name: "Gurunanak Jayanti" },
    { date: "25-Dec-2026", day: "Friday", name: "Christmas" },
    { date: "30-Dec-2026", day: "Wednesday", name: "Winter Break - 2026-2027" },
    { date: "31-Dec-2026", day: "Thursday", name: "Winter Break - 2026-2027" },
];

const pastHolidays = [
    { date: "26-Jan-2026", day: "Monday", name: "Republic Day" },
];

const HOLIDAY_DATES = [
    "2026-03-04", "2026-04-03", "2026-05-27", "2026-06-24",
    "2026-06-25", "2026-06-26", "2026-08-28", "2026-10-02",
    "2026-10-20", "2026-11-09", "2026-11-24", "2026-12-25",
    "2026-12-30", "2026-12-31"
];

function renderHolidayGrids() {
    const upcomingContainer = document.querySelector("#upcoming-holidays-container");
    const pastContainer = document.querySelector("#past-holidays-container");

    function createRows(holidays) {
        let html = "";
        for (let i = 0; i < holidays.length; i++) {
            const h = holidays[i];
            html += `
                <div class="data-grid__row">
                    <div class="data-grid__cell">${h.date}, ${h.day}</div>
                    <div class="data-grid__cell">
                        <div class="data-grid__holiday-info">
                            <img src="assets/calendar.svg.svg" alt="Calendar Icon" class="icon-calendar icon-calendar--small">
                            <span>${h.name}</span>
                        </div>
                    </div>
                    <div class="data-grid__cell"></div>
                </div>
            `;
        }
        return html;
    }

    if (upcomingContainer) {
        upcomingContainer.innerHTML = createRows(upcomingHolidays);
    }

    if (pastContainer) {
        pastContainer.innerHTML = createRows(pastHolidays);
    }

    applyDashboardFilters();
}

function setupHeaderNav() {
    const navLinks = document.querySelectorAll(".header__link");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            event.preventDefault();
            navLinks.forEach(function (item) {
                item.classList.remove("header__link--active");
            });
            this.classList.add("header__link--active");
        });
    });
}

function setupApplyLeave() {
    const applyButton = document.getElementById("apply-leave-btn");
    const modal = document.getElementById("leave-modal");
    const closeBtn = document.getElementById("close-modal");
    const cancelBtn = document.getElementById("cancel-leave");

    if (applyButton && modal) {
        applyButton.addEventListener("click", function () {
            modal.classList.add("modal--open");

            //before 2 months and after 5 months
            const today = new Date();
            const minDate = new Date();
            minDate.setMonth(today.getMonth() - 2);
            const maxDate = new Date();
            maxDate.setMonth(today.getMonth() + 5);

            const formatDate = (date) => date.toISOString().split("T")[0];

            const fromInput = document.getElementById("leave-date-from");
            const toInput = document.getElementById("leave-date-to");

            if (fromInput && toInput) {
                fromInput.min = formatDate(minDate);
                fromInput.max = formatDate(maxDate);
                toInput.min = formatDate(minDate);
                toInput.max = formatDate(maxDate);
            }
        });
    }

    const closeModal = function () {
        if (modal) {
            modal.classList.remove("modal--open");
        }
    };

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (cancelBtn) cancelBtn.addEventListener("click", closeModal);

    if (modal) {
        modal
            .querySelector(".modal__overlay")
            .addEventListener("click", closeModal);
    }

    const leaveForm = document.getElementById("leave-application-form");
    if (leaveForm) {
        leaveForm.addEventListener("submit", async function (e) {
            e.preventDefault();

            //leave type
            const leaveTypeSelect = document.getElementById("leave-type-select");
            const leaveTypeVal = leaveTypeSelect.options[leaveTypeSelect.selectedIndex].text.trim();
            const errorLeaveType = document.getElementById("error-leave-type");

            if (!leaveTypeSelect.value) {
                leaveTypeSelect.classList.add("form-group__input--error");
                errorLeaveType.textContent = "Select a value for Leave type";
                return;
            } else {
                leaveTypeSelect.classList.remove("form-group__input--error");
                errorLeaveType.textContent = "";
            }

            //from date
            const dateFrom = document.getElementById("leave-date-from");
            const errorDateFrom = document.getElementById("error-date-from");
            if (!dateFrom.value) {
                dateFrom.classList.add("form-group__input--error");
                errorDateFrom.textContent = "From is required.";
                return;
            } else {
                dateFrom.classList.remove("form-group__input--error");
                errorDateFrom.textContent = "";
            }

            //to date
            const dateTo = document.getElementById("leave-date-to");
            const errorDateTo = document.getElementById("error-date-to");
            if (!dateTo.value) {
                dateTo.classList.add("form-group__input--error");
                errorDateTo.textContent = "To is required.";
                return;
            } else {
                dateTo.classList.remove("form-group__input--error");
                errorDateTo.textContent = "";
            }

            //reason
            const reason = document.getElementById("leave-reason");
            const errorReason = document.getElementById("error-reason");
            if (!reason.value.trim()) {
                reason.classList.add("form-group__textarea--error");
                errorReason.textContent = "Reason for leave is required.";
                return;
            } else {
                reason.classList.remove("form-group__textarea--error");
                errorReason.textContent = "";
            }

            const fromDateObj = new Date(dateFrom.value);
            const toDateObj = new Date(dateTo.value);

            if (toDateObj < fromDateObj) {
                alert("To date cannot be before From date");
                return;
            }

            //max 5 days consecutive
            const totalLeaveDays = calculateDays(fromDateObj, toDateObj);

            if (totalLeaveDays > 5) {
                alert("You cannot apply for more than 5 consecutive days of leave!");
                return;
            }

            //holiday and weekend check
            const checkWeekend = (dateStr) => {
                const day = new Date(dateStr).getDay();
                return day === 0 || day === 6; 
            };

            if (HOLIDAY_DATES.includes(dateFrom.value) || HOLIDAY_DATES.includes(dateTo.value)) {
                alert("Cannot apply leave on a Holiday or Break!");
                return;
            }

            if (checkWeekend(dateFrom.value) || checkWeekend(dateTo.value)) {
                alert("Leave cannot be applied on weekends!");
                return;
            }

            //my day
            if (leaveTypeVal === "My Day") {
                const isBirthday = dateFrom.value.endsWith("-06-16");
                const isAnniversary = dateFrom.value.endsWith("-11-01");
                const isSameDate = (dateFrom.value === dateTo.value);
                const dayOfWeek = fromDateObj.getDay(); // 0 is Sunday
                const isWeekend = (dayOfWeek === 0 || dayOfWeek === 6);

                if (!(isBirthday || isAnniversary)) {
                    alert("My Day can only be applied for Birthday or Anniversary.");
                    return;
                } else if (!isSameDate) {
                    alert("My Day can only be applied for a single day!");
                    return;
                }
            }

            //half day
            const isHalfDayFinal = document.getElementById("half-day-check").checked;
            if (isHalfDayFinal && dateFrom.value !== dateTo.value) {
                alert("Half day can only be applied on single day.");
                return;
            }

            //balance
            const leaveAmountFinal = isHalfDayFinal ? 0.5 : totalLeaveDays;
            const balances = JSON.parse(localStorage.getItem("zohoBalances")) || DEFAULT_BALANCES;
            const currentBalance = balances[leaveTypeSelect.value]?.avail || 0;

            if (currentBalance <= 0) {
                alert(`${leaveTypeVal} balance is 0`);
                return;
            }

            if (currentBalance < leaveAmountFinal) {
                alert(`Insufficient ${leaveTypeVal} balance!`);
                return;
            }

            //date overlap
            const existingLeaves = JSON.parse(localStorage.getItem("zohoLeaves") || "[]");
            const isOverlapping = existingLeaves.some(leave => {
                const exStart = new Date(leave.fromDate);
                const exEnd = new Date(leave.toDate);
                return fromDateObj <= exEnd && toDateObj >= exStart;
            });

            if (isOverlapping) {
                alert("You have already applied for leave on these dates!");
                return;
            }
            //connected to google spreadsheet
            const FORM_ID_VAL = "1FAIpQLScYsmGXi3KXpY7io2zRssMmD3Nlf-qPsL4btrES3Qt7hcDNrw";
            const GOOGLE_FORM_ACTION_URL = `https://docs.google.com/forms/d/e/${FORM_ID_VAL}/formResponse`;

            const dataEncoded = new URLSearchParams({
                "entry.77070598": leaveTypeVal,
                "entry.999215260": dateFrom.value,
                "entry.1578781002": dateTo.value,
                "entry.945596345": document.getElementById("leave-email")?.value || "",
                "entry.668215198": reason.value,
            });

            fetch(GOOGLE_FORM_ACTION_URL, {
                method: "POST",
                mode: "no-cors",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: dataEncoded.toString(),
            })
                .then(() => {
                    updateCardBalancesLocally(leaveTypeSelect.value, leaveAmountFinal);
                    saveLeaveToLocalStorage({
                        leaveType: leaveTypeVal,
                        fromDate: dateFrom.value,
                        toDate: dateTo.value,
                        reason: reason.value,
                        isHalfDay: isHalfDayFinal,
                    });
                    loadAndRenderLeaves();
                    leaveForm.reset();
                    closeModal();
                })
                .catch((error) => {
                    console.error("Submission error:", error);
                    updateCardBalancesLocally(leaveTypeSelect.value, leaveAmountFinal);
                    saveLeaveToLocalStorage({
                        leaveType: leaveTypeVal,
                        fromDate: dateFrom.value,
                        toDate: dateTo.value,
                        reason: reason.value,
                        isHalfDay: isHalfDayFinal,
                    });
                    loadAndRenderLeaves();
                    leaveForm.reset();
                    closeModal();
                });
        });
    }

    //clear errors when opening modal
    if (applyButton) {
        applyButton.addEventListener("click", function () {
            document
                .querySelectorAll(".form-group__error-msg")
                .forEach((element) => (element.textContent = ""));
            document
                .querySelectorAll(".form-group__input--error")
                .forEach((element) => element.classList.remove("form-group__input--error"));
            document
                .querySelectorAll(".form-group__textarea--error")
                .forEach((element) => element.classList.remove("form-group__textarea--error"));
        });
    }
}

//dropdown selection
function applyDashboardFilters() {
    const filters = [
        { selectId: "filter-upcoming", leavesId: "upcoming-leaves-container", holidaysId: "upcoming-holidays-container" },
        { selectId: "filter-past", leavesId: "past-leaves-container", holidaysId: "past-holidays-container" }
    ];

    filters.forEach(({ selectId, leavesId, holidaysId }) => {
        const select = document.getElementById(selectId);
        const leavesContainer = document.getElementById(leavesId);
        const holidaysContainer = document.getElementById(holidaysId);

        if (!select || !leavesContainer || !holidaysContainer) return;

        const val = select.value;
        const hasLeaves = leavesContainer.querySelectorAll(".data-grid__row").length > 0;
        const hasHolidays = holidaysContainer.querySelectorAll(".data-grid__row").length > 0;

        if (val === "all") {
            if (hasLeaves) {
                leavesContainer.classList.remove("u-hidden");
            } else {
                leavesContainer.classList.add("u-hidden");
            }

            if (hasHolidays) {
                holidaysContainer.classList.remove("u-hidden");
            } else {
                holidaysContainer.classList.add("u-hidden");
            }
        } else if (val === "leaves") {
            if (hasLeaves) {
                leavesContainer.classList.remove("u-hidden");
            } else {
                leavesContainer.classList.add("u-hidden");
            }
            holidaysContainer.classList.add("u-hidden");
        } else if (val === "holidays") {
            leavesContainer.classList.add("u-hidden");
            if (hasHolidays) {
                holidaysContainer.classList.remove("u-hidden");
            } else {
                holidaysContainer.classList.add("u-hidden");
            }
        }
    });
}

function setupDashboardFilters() {
    ["filter-upcoming", "filter-past"].forEach(id => {
        const select = document.getElementById(id);
        if (select) {
            select.addEventListener("change", applyDashboardFilters);
        }
    });
}

window.addEventListener("DOMContentLoaded", function () {
    renderHolidayGrids();
    setupHeaderNav();
    setupApplyLeave();
    setupDashboardFilters();
    loadAndRenderLeaves();
    initializeCardBalances();
});

const DEFAULT_BALANCES = {
    myday: { avail: 1, booked: 0 },
    compensatory: { avail: 2, booked: 0 },
    personal: { avail: 24, booked: 0 },
};

function initializeCardBalances() {
    let saved = localStorage.getItem("zohoBalances");
    let balances;

    if (saved) {
        balances = JSON.parse(saved);
    } else {
        balances = DEFAULT_BALANCES;
        localStorage.setItem("zohoBalances", JSON.stringify(balances));
    }

    const updateElement = (id, val) => {
        const element = document.getElementById(id);
        if (element) element.textContent = val;
    };

    updateElement("myday-available", balances.myday.avail);
    updateElement("myday-booked", balances.myday.booked);
    updateElement("comp-available", balances.compensatory.avail);
    updateElement("comp-booked", balances.compensatory.booked);
    updateElement("personal-available", balances.personal.avail);
    updateElement("personal-booked", balances.personal.booked);

    // leaves booked this year's count
    const totalBooked = balances.myday.booked + balances.compensatory.booked + balances.personal.booked;
    const totalBookedElement = document.getElementById("total-booked-count");
    if (totalBookedElement) {
        totalBookedElement.textContent = `${totalBooked} day(s)`;
    }
}

function updateCardBalancesLocally(key, amount) {
    let balances = JSON.parse(localStorage.getItem("zohoBalances")) || DEFAULT_BALANCES;

    if (key && balances[key]) {
        balances[key].avail -= amount;
        balances[key].booked += amount;
        localStorage.setItem("zohoBalances", JSON.stringify(balances));
        initializeCardBalances();
    }
}

//local storage
function saveLeaveToLocalStorage(leave) {
    const leaves = JSON.parse(localStorage.getItem("zohoLeaves") || "[]");
    leaves.push({
        ...leave,
        id: Date.now(),
        appliedDate: new Date().toISOString(),
    });
    localStorage.setItem("zohoLeaves", JSON.stringify(leaves));
}

function loadAndRenderLeaves() {
    const leaves = JSON.parse(localStorage.getItem("zohoLeaves") || "[]");
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    //filtering
    const upcomingLeaves = leaves.filter(
        (leave) => new Date(leave.fromDate) >= today,
    );
    const pastLeaves = leaves.filter((leave) => new Date(leave.toDate) < today);

    //sorting date wise
    upcomingLeaves.sort((a, b) => new Date(a.fromDate) - new Date(b.fromDate));
    pastLeaves.sort((a, b) => new Date(b.fromDate) - new Date(a.fromDate));

    renderLeavesGrid("upcoming-leaves-container", upcomingLeaves);
    renderLeavesGrid("past-leaves-container", pastLeaves);
    applyDashboardFilters();
}

function renderLeavesGrid(containerId, leaves) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (leaves.length === 0) {
        container.classList.add("u-hidden");
        return;
    }

    container.classList.remove("u-hidden");

    let html = "";
    for (let i = 0; i < leaves.length; i++) {
        const leave = leaves[i];
        html += `
            <div class="data-grid__row">
                <div class="data-grid__cell">${formatDate(leave.fromDate)} - ${formatDate(leave.toDate)}</div>
                <div class="data-grid__cell">${leave.leaveType}${leave.isHalfDay ? " (Half Day)" : ""}</div>
                <div class="data-grid__cell">${leave.reason}</div>
            </div>
        `;
    }
    container.innerHTML = html;
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

function calculateDays(start, end) {
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
}
