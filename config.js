var config = {
    address: "localhost", 
    port: 8080,
    basePath: "/",
    ipWhitelist: ["127.0.0.1", "::ffff:127.0.0.1", "::1"],
    language: "tr",
    timeFormat: 24,
    units: "metric",
    modules: [
        {
            module: "alert",
        },
        {
            module: "updatenotification",
            position: "top_bar"
        },
        {
            module: "clock",
            position: "top_left"
        },
        {
            module: "calendar",
            header: "Takvim",
            position: "top_left",
            config: {
                calendars: [
                    {
                        symbol: "calendar-check",
                        url: "webcal://www.calendarlabs.com/ical-calendar/ics/76/US_Holidays.ics"
                    }
                ]
            }
        },
        {
            module: "compliments",
            position: "lower_third",
            config: {
                compliments: {
                    anytime: [
                        "Harika görünüyorsun Nilsu!",
                        "Bugün yine çok güzelsin Nilsu!"
                    ],
                    morning: [
                        "Günaydın Nilsu!",
                        "Güneşli bir gün seni bekliyor Nilsu!",
                        "Bugün harika bir gün olacak Nilsu!"
                    ],
                    afternoon: [
                        "İyi günler Nilsu!",
                        "Günün nasıl geçiyor Nilsu?"
                    ],
                    evening: [
                        "İyi akşamlar Nilsu!",
                        "Günün yorgunluğunu atma vakti Nilsu!"
                    ]
                }
            }
        },
        {
            module: "weather",
            position: "top_right",
            config: {
                weatherProvider: "openweathermap",
                type: "current",
                location: "Izmir",
                locationID: "311044",
                apiKey: "SENIN_API_ANAHTARIN"
            }
        },
        {
            module: "weather",
            position: "top_right",
            header: "Hava Tahmini",
            config: {
                weatherProvider: "openweathermap",
                type: "forecast",
                location: "Izmir",
                locationID: "311044",
                apiKey: "SENIN_API_ANAHTARIN"
            }
        },
        {
            module: "newsfeed",
            position: "bottom_bar",
            config: {
                feeds: [
                    {
                        title: "BBC Türkçe",
                        url: "http://feeds.bbci.co.uk/turkce/rss.xml"
                    }
                ],
                showSourceTitle: true,
                showPublishDate: true,
                broadcastNewsFeeds: true,
                broadcastNewsUpdates: true
            }
        },
    ]
};

if (typeof module !== "undefined") {module.exports = config;}