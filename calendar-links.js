(function () {
    "use strict";

    function calendarURL(value) {
        value = value.trim();
        let url;
        if (/^https?:/i.test(value)) {
            url = new URL(value);
            if (url.protocol !== "https:" || url.hostname !== "calendar.google.com" ||
                !/^\/calendar\/(?:u\/\d+\/)?embed\/?$/.test(url.pathname) ||
                url.username || url.password || url.port) {
                throw new Error("Use an HTTPS Google Calendar embed URL from calendar.google.com.");
            }
            if (!url.searchParams.getAll("src").length ||
                url.searchParams.getAll("src").some(id => !validID(id))) {
                throw new Error("The embed URL must contain a valid calendar src value.");
            }
            url.pathname = "/calendar/embed";
            url.hash = "";
        } else {
            if (!validID(value)) {
                throw new Error("Enter a calendar ID (usually an email address) or a Google Calendar embed URL.");
            }
            url = new URL("https://calendar.google.com/calendar/embed");
            url.searchParams.set("src", value);
        }
        return url;
    }

    function validID(value) {
        return /^[^\s<>"'/?&=:@]+@[^\s<>"'/?&=:@]+\.[^\s<>"'/?&=:@]+$/.test(value);
    }

    function subscriptionURL(value) {
        if (!value.trim()) return null;
        let url;
        try { url = new URL(value.trim()); } catch {
            throw new Error("Enter a complete HTTPS subscription URL, or leave it blank.");
        }
        if (url.protocol !== "https:" || url.username || url.password) {
            throw new Error("The subscription URL must use HTTPS and must not contain a username or password.");
        }
        return url;
    }

    window.CalendarLinks = { calendarURL, subscriptionURL };
}());

