import { reportTrouble } from "./lib/report";

/** أي عطل في سيرفر الموقع بيتعد، ولو كتروا في ساعة بيطلع تنبيه. */
export const onRequestError = () => reportTrouble("error");
