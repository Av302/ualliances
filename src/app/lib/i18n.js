import en from "@app/messages/en.json";
import ar from "@app/messages/ar.json";

export function getMessages(locale) {
    return locale === "ar" ? ar : en;
}
